import AxeBuilder from '@axe-core/playwright';
import { test, expect, openChat, showEverything, type Page } from './fixtures';

// axe finds problems a machine can see: low contrast, missing labels, bad ARIA.
// The rules are the same in every browser, so Chromium alone is enough.
const checkWithAxe = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .exclude('nextjs-portal') // Next.js dev button, never on the real site
    .analyze();
  // Keep only the useful parts, so a failure is easy to read
  const problems = violations.map((rule) => ({
    rule: rule.id,
    help: rule.help,
    where: rule.nodes.slice(0, 5).map((node) => `${node.target} :: ${node.any[0]?.message ?? ''}`),
  }));
  expect(problems).toEqual([]);
};

const paths = [
  '/', '/projects', '/notes', '/about', '/experience', '/skills', '/contact',
  '/project/vybe', '/experience/konvato', '/this-page-does-not-exist',
];

test.describe('axe', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'same rules in every browser');
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  for (const theme of ['dark', 'light'] as const) {
    for (const path of paths) {
      test(`${path} in ${theme} mode`, async ({ page }) => {
        await page.goto(path);
        if (theme === 'light') await page.getByRole('button', { name: 'Switch to light mode' }).click();
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        await showEverything(page);
        await checkWithAxe(page);
      });
    }
  }

  for (const theme of ['dark', 'light'] as const) {
    test(`open menu in ${theme} mode`, async ({ page }) => {
      await page.goto('/');
      if (theme === 'light') await page.getByRole('button', { name: 'Switch to light mode' }).click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await page.getByRole('button', { name: 'Menu' }).click();
      await page.waitForTimeout(1200); // let the slide-in finish
      await checkWithAxe(page);
    });
  }

  test('open chat', async ({ page }) => {
    await page.goto('/contact');
    await showEverything(page); // half-faded text would look too faint
    await openChat(page);
    await checkWithAxe(page);
  });
});

test.describe('keyboard only', () => {
  // Safari skips links when you press Tab unless a Mac setting is changed.
  test.skip(({ browserName }) => browserName === 'webkit', 'Tab skips links in Safari by default');

  test('first Tab reaches "Skip to content"', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL('/#main-content');
  });

  test('menu opens, keeps focus inside, and gives focus back', async ({ page }) => {
    await page.goto('/');
    const button = page.getByRole('button', { name: 'Menu' });
    await button.focus();
    await page.keyboard.press('Enter');

    const menu = page.getByRole('dialog', { name: 'Menu' });
    await expect(menu.getByRole('button', { name: 'Close menu' })).toBeFocused();

    // Tab more times than there are links: focus must never leave the menu
    const count = await menu.locator('a[href], button').count();
    for (let i = 0; i < count + 2; i += 1) {
      await page.keyboard.press('Tab');
      expect(await menu.evaluate((el) => el.contains(document.activeElement))).toBe(true);
    }

    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(button).toBeFocused();
  });

  test('contact form can be filled and sent without a mouse', async ({ page }) => {
    await page.route('**/api/contact', (route) => route.fulfill({ json: { ok: true } }));
    await page.goto('/contact');
    await page.getByLabel('Your name').focus();
    await page.keyboard.type('Test Person');
    await page.keyboard.press('Tab');
    await page.keyboard.type('test@example.com');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Space'); // choose the first project type
    await expect(page.getByRole('radio').first()).toBeChecked();
    await page.keyboard.press('Tab');
    await page.keyboard.type('Hello');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(page.getByText('Thanks, your message has been sent.')).toBeVisible();
  });
});
