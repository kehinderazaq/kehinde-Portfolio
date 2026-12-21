import { test, expect, showEverything } from './fixtures';

// Compares each page with a saved picture. If you changed the design on purpose,
// save new pictures with: npm run test:visual:update
//
// Fonts look slightly different on Mac and Linux, so this runs on your Mac only.
test.skip(({ browserName }) => browserName !== 'chromium', 'one browser is enough for layout');
test.skip(!!process.env.CI, 'the saved pictures were made on a Mac');
test.use({ contextOptions: { reducedMotion: 'reduce' } });

const pages = [
  { name: 'home', path: '/' },
  { name: 'projects', path: '/projects' },
  { name: 'notes', path: '/notes' },
  { name: 'about', path: '/about' },
  { name: 'experience', path: '/experience' },
  { name: 'skills', path: '/skills' },
  { name: 'contact', path: '/contact' },
  { name: 'project-detail', path: '/project/vybe' },
  { name: 'experience-detail', path: '/experience/konvato' },
  { name: 'not-found', path: '/this-page-does-not-exist' },
];

for (const [screen, viewport] of Object.entries({
  phone: { width: 390, height: 844 },
  desktop: { width: 1440, height: 900 },
})) {
  test.describe(screen, () => {
    test.use({ viewport });

    for (const { name, path } of pages) {
      test(`${name} looks the same`, async ({ page }) => {
        await page.goto(path);
        await showEverything(page);
        await expect(page).toHaveScreenshot(`${name}-${screen}.png`, {
          fullPage: true,
          stylePath: 'tests/visual.css',
          maxDiffPixels: 100, // tiny: even one changed word fails
          // The year changes every January
          mask: [page.getByText(/^(©|Portfolio —) \d{4}/)],
        });
      });
    }
  });
}
