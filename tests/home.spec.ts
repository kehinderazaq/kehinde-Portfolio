import { test, expect } from './fixtures';
import { curatedProjects } from '../src/store/portfolioData';

test('home page loads', async ({ page }) => {
  // 1. Go: open the page ("/" is added to baseURL from playwright.config.ts)
  await page.goto('/');

  // 2. Check: the browser tab title contains my name
  await expect(page).toHaveTitle(/Kehinde Razaq/);

  // 3. Check: the main heading is visible and spelled correctly
  const heading = page.getByRole('heading', { level: 1 });
  await expect(heading).toBeVisible();
  await expect(heading).toContainText('Razaq');
});

test('shows the first four projects, and each opens its own page', async ({ page }) => {
  await page.goto('/');
  // Look only inside the "Selected work" section
  const rows = page.locator('#work a[href^="/project/"]');
  await expect(rows).toHaveCount(4);

  const first = curatedProjects[0];
  await rows.first().click();
  await expect(page).toHaveURL(`/project/${first.id}`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(first.displayName);
});

test('stack tabs switch the details shown', async ({ page }) => {
  await page.goto('/');
  const tab = page.getByRole('tab', { name: 'AI and automation that remove manual work' });
  await tab.click();

  await expect(tab).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toContainText('n8n workflows and AI agents');
});

test('the résumé downloads as a real PDF', async ({ page }) => {
  await page.goto('/');
  const link = page.getByRole('main').getByRole('link', { name: 'Résumé' });
  const href = await link.getAttribute('href');

  const response = await page.request.get(href!);
  expect(response.status()).toBe(200);
  expect((await response.body()).subarray(0, 4).toString()).toBe('%PDF');
});
