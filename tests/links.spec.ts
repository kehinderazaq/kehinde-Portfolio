import { test, expect } from './fixtures';

// Reads pages without drawing them, so one browser is enough.
test.skip(({ browserName }) => browserName !== 'chromium', 'no browser needed');

const pick = (html: string, pattern: RegExp) => html.match(pattern)?.[1] ?? '';

test('every internal link works, and every page has its own title and description', async ({ request }) => {
  // Start from the sitemap, then follow every link, like a search engine does.
  // (The menu is only added to the page when opened, so its links are not in the HTML.)
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const listed = [...sitemap.matchAll(/<loc>([^<]+)/g)].map(([, url]) => new URL(url).pathname);
  expect(listed.length).toBeGreaterThan(10);
  const queue = [...listed];
  const foundOn = new Map(listed.map((path) => [path, 'the sitemap']));
  const broken: string[] = [];
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();

  while (queue.length) {
    const path = queue.shift()!;
    const response = await request.get(path);
    if (!response.ok()) {
      broken.push(`${path} (${response.status()}), linked from ${foundOn.get(path)}`);
      continue;
    }
    if (!response.headers()['content-type']?.includes('text/html')) continue;

    const html = await response.text();
    const title = pick(html, /<title>([^<]*)/);
    const description = pick(html, /<meta name="description" content="([^"]*)/);
    expect(title, `${path} needs a title`).not.toBe('');
    expect(description, `${path} needs a description`).not.toBe('');
    expect(titles.get(title), `${path} repeats the title of another page`).toBeUndefined();
    expect(descriptions.get(description), `${path} repeats the description of another page`).toBeUndefined();
    titles.set(title, path);
    descriptions.set(description, path);

    for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) {
      if (!foundOn.has(href)) {
        foundOn.set(href, path);
        queue.push(href);
      }
    }
  }

  expect(broken).toEqual([]);

  // Every page a visitor can reach should be in the sitemap
  expect(listed.sort()).toEqual([...titles.values()].sort());
});

test('robots.txt allows Google and points to the sitemap', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toMatch(/Sitemap: https:\/\/.+\/sitemap\.xml/);
  expect(robots).not.toMatch(/^Disallow: \/\s*$/m);
});
