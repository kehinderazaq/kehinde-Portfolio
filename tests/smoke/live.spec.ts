import { test, expect } from '@playwright/test';
import { curatedProjects } from '../../src/store/portfolioData';

// Quick checks on the REAL site after a deploy: npm run test:smoke
// Nothing here sends a message.

test('home page is up', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Razaq');
});

test('main pages open', async ({ page }) => {
  for (const path of ['/projects', '/notes', '/about', '/experience', '/skills', '/contact']) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }
});

test('menu works', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('dialog', { name: 'Menu' }).getByRole('link', { name: /^Contact/ }).click();
  await expect(page).toHaveURL('/contact');
});

test('contact form is ready, and its API is deployed', async ({ page, request }) => {
  await page.goto('/contact');
  await expect(page.getByLabel('Your name')).toBeEditable();
  await expect(page.getByLabel('Email address')).toBeEditable();
  await expect(page.getByRole('button', { name: 'Send message' })).toBeEnabled();

  // Pretend to be another website: a working API refuses with 403 and sends nothing.
  const response = await request.post('/api/contact', { headers: { Origin: 'https://example.com' }, data: {} });
  expect(response.status(), '404 means the API is not deployed').toBe(403);
});

test('résumé downloads', async ({ request }) => {
  const response = await request.get('/Kehinde-Razaq-CV.pdf');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('pdf');
});

for (const { displayName, liveUrl } of curatedProjects) {
  if (!liveUrl) continue;
  test(`${displayName} live link works`, async ({ page }) => {
    const response = await page.goto(liveUrl);
    expect(response?.status()).toBeLessThan(400);
  });
}
