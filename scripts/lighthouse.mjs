// Measures speed with Lighthouse: npm run perf
// Needs the production site running: npm run build && npm run start
// Other address or pages: npm run perf -- https://www.kehinderazaq.com / /contact
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { cpus, tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from '@playwright/test';
import lighthouse from 'lighthouse';

const RUNS = 3;
const MINIMUM = { performance: 90, accessibility: 95, 'best-practices': 95, seo: 95 };
const PORT = 9333;

const [site = 'http://localhost:3000', ...given] = process.argv.slice(2);
const paths = given.length ? given : ['/', '/contact', '/project/vybe'];

const html = await fetch(site).then((response) => response.text()).catch(() => {
  console.error(`Nothing is running at ${site}. Run: npm run build && npm run start`);
  process.exit(1);
});
if (html.includes('hmr-client')) {
  console.error(`${site} is the dev server, so the score would be wrong. Stop it, then run: npm run build && npm run start`);
  process.exit(1);
}

// With an Intel version of Node on an Apple chip, Chrome would start in slow mode. Force the native one.
const args = ['--headless=new', `--remote-debugging-port=${PORT}`, '--no-first-run'];
const profile = mkdtempSync(join(tmpdir(), 'lighthouse-'));
const command = [chromium.executablePath(), ...args, `--user-data-dir=${profile}`, 'about:blank'];
if (process.platform === 'darwin' && cpus()[0].model.includes('Apple')) command.unshift('/usr/bin/arch', '-arm64');
const chrome = spawn(command[0], command.slice(1), { stdio: 'ignore' });

const median = (values) => values.sort((a, b) => a - b)[Math.floor(values.length / 2)];
let failed = false;
try {
  for (let i = 0; i < 40; i += 1) {
    if (await fetch(`http://localhost:${PORT}/json/version`).then(() => true, () => false)) break;
    await new Promise((done) => setTimeout(done, 250));
  }
  mkdirSync('lighthouse-report', { recursive: true });
  const measure = (path) => lighthouse(new URL(path, site).href, { port: PORT, output: 'html', logLevel: 'error' });
  await measure(paths[0]); // warm-up: the first run in a cold browser is always slow

  const rows = {};
  for (const path of paths) {
    const runs = [];
    for (let i = 0; i < RUNS; i += 1) runs.push(await measure(path));
    const row = {};
    for (const [id, minimum] of Object.entries(MINIMUM)) {
      row[id] = Math.round(median(runs.map((run) => run.lhr.categories[id].score * 100)));
      if (row[id] < minimum) failed = true;
    }
    const seconds = (id) => `${(median(runs.map((run) => run.lhr.audits[id].numericValue)) / 1000).toFixed(1)}s`;
    row.LCP = seconds('largest-contentful-paint');
    row.TBT = `${Math.round(median(runs.map((run) => run.lhr.audits['total-blocking-time'].numericValue)))}ms`;
    row.CLS = median(runs.map((run) => run.lhr.audits['cumulative-layout-shift'].numericValue)).toFixed(3);
    rows[path] = row;
    writeFileSync(`lighthouse-report/${path.replaceAll('/', '_') || '_'}.html`, runs[RUNS - 1].report);
  }
  console.table(rows);
  console.log('Full reports: lighthouse-report/');
  if (failed) console.error('Below the minimum:', MINIMUM);
} finally {
  chrome.kill();
  await new Promise((done) => setTimeout(done, 500));
  rmSync(profile, { recursive: true, force: true, maxRetries: 3 });
}
process.exit(failed ? 1 : 0);
