import { test, expect, openChat } from './fixtures';
import { curatedProjects, portfolioConfig } from '../src/store/portfolioData';

const screens = [
  { name: 'phone', width: 390, height: 844 },
  { name: 'tablet', width: 820, height: 1180 },
  { name: 'desktop', width: 1440, height: 900 },
];

const paths = [
  '/', '/projects', '/notes', '/about', '/experience', '/skills', '/contact', '/this-page-does-not-exist',
  ...curatedProjects.map((project) => `/project/${project.id}`),
  ...portfolioConfig.experience.map((job) => `/experience/${job.id}`),
];

// A loop inside a loop: every page at every screen size.
for (const { name, width, height } of screens) {
  test.describe(name, () => {
    test.use({ viewport: { width, height } });

    for (const path of paths) {
      test(`${path} fits the screen`, async ({ page }) => {
        await page.goto(path);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow, 'page is wider than the screen').toBeLessThanOrEqual(0);
      });
    }

    test('menu opens and goes to Contact', async ({ page }) => {
      await page.goto('/');
      await page.getByRole('button', { name: 'Menu' }).click();
      await page.getByRole('dialog', { name: 'Menu' }).getByRole('link', { name: /^Contact/ }).click();
      await expect(page).toHaveURL('/contact');
    });

    test('chat panel fits the screen', async ({ page }) => {
      await page.goto('/');
      await openChat(page);
      // ratio 1 means every part of the panel is on screen
      await expect(page.getByRole('dialog', { name: /AI assistant/ })).toBeInViewport({ ratio: 1 });
    });
  });
}
