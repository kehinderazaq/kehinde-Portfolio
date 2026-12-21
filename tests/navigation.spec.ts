import { test, expect } from './fixtures';

test('menu link opens the Work page', async ({ page }) => {
  await page.goto('/');

  // Action: open the menu, then click a link inside it
  await page.getByRole('button', { name: 'Menu' }).click();
  const menu = page.getByRole('dialog', { name: 'Menu' });
  await menu.getByRole('link', { name: /^Work/ }).click();

  // Check: right page, and the menu closed behind us
  await expect(page).toHaveURL('/projects');
  await expect(page).toHaveTitle(/^Work/);
  await expect(menu).toBeHidden();
});

test('Escape closes the menu', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu' }).click();
  const menu = page.getByRole('dialog', { name: 'Menu' });
  await expect(menu).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
});

test('choosing the page you are already on scrolls back to the top', async ({ page }) => {
  await page.goto('/about');
  await page.getByRole('link', { name: "Let's talk." }).scrollIntoViewIfNeeded();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(300);

  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('dialog', { name: 'Menu' }).getByRole('link', { name: /^About/ }).click();

  // expect.poll keeps asking until it is true, because the scroll is animated
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});
