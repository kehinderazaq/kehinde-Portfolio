import { test as base, expect, type Page } from '@playwright/test';

// The site's security header includes `upgrade-insecure-requests`. WebKit applies
// it to http://localhost too, which blocks every script. For WebKit only, remove
// that one rule from each page; the rest of the header stays in place.
export const test = base.extend({
  page: async ({ page, browserName }, use) => {
    if (browserName === 'webkit') {
      await page.route('**/*', async (route) => {
        if (route.request().resourceType() !== 'document') return route.fallback();
        const response = await route.fetch();
        const headers = response.headers();
        headers['content-security-policy'] = (headers['content-security-policy'] ?? '')
          .replace(/;?\s*upgrade-insecure-requests/, '');
        await route.fulfill({ response, headers });
      });
    }
    await use(page);
  },
});

export { expect, type Page };

// The chat button only exists in `npm run dev`, or in a build made with
// N8N_CHAT_WEBHOOK_URL set (GitHub does that). Skip, with a reason, on other local builds.
export const openChat = async (page: Page) => {
  const button = page.getByRole('button', { name: 'Ask AI' });
  test.skip(!process.env.CI && (await button.count()) === 0, 'chat is off in this build');
  await button.click();
};

// Sections fade in as you scroll. Scroll through once so everything is visible,
// then go back to the top.
export const showEverything = async (page: Page) => {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const pause = (ms: number) => new Promise((done) => setTimeout(done, ms));
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await pause(80);
    }
    await pause(1000); // the last fade takes 0.9s
    window.scrollTo({ top: 0, behavior: 'instant' });
    await pause(300);
  });
};
