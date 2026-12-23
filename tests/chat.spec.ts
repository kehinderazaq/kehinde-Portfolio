import { test, expect, openChat } from './fixtures';

// Every chat reply is mocked, so tests never use your n8n or AI credit.

test('greets people who are hiring and people with a project', async ({ page }) => {
  await page.goto('/');
  await openChat(page);
  const greeting = page.getByRole('log');
  await expect(greeting).toContainText('hiring for a role');
  await expect(greeting).toContainText('project in mind');
});

test('sends a question and shows the reply', async ({ page }) => {
  let sent: { message?: string; sessionId?: string } = {};
  await page.route('**/api/chat', async (route) => {
    sent = route.request().postDataJSON();
    await route.fulfill({ json: { reply: 'Kehinde works with C# and React.' } });
  });

  await page.goto('/');
  await openChat(page);
  const send = page.getByRole('button', { name: 'Send', exact: true });
  await expect(send).toBeDisabled(); // nothing typed yet

  await page.getByLabel('Your message').fill('What do you work with?');
  await send.click();

  const log = page.getByRole('log');
  await expect(log).toContainText('What do you work with?');
  await expect(log).toContainText('Kehinde works with C# and React.');
  await expect(page.getByLabel('Your message')).toHaveValue('');
  expect(sent.message).toBe('What do you work with?');
  expect(sent.sessionId).toMatch(/^[a-f0-9]{32}$/);
});

test('shows an error with a link to the contact page', async ({ page }) => {
  await page.route('**/api/chat', (route) =>
    route.fulfill({ status: 502, json: { error: 'I could not get a reply. Please try again.' } }),
  );

  await page.goto('/');
  await openChat(page);
  await page.getByLabel('Your message').fill('Hello');
  await page.keyboard.press('Enter'); // Enter sends too

  await expect(page.getByRole('log')).toContainText('I could not get a reply.');
  await page.getByRole('link', { name: 'send a message' }).click();
  await expect(page).toHaveURL('/contact');
});

test('Escape closes the chat', async ({ page }) => {
  await page.goto('/');
  await openChat(page);
  const panel = page.getByRole('dialog', { name: /AI assistant/ });
  await expect(panel).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test('the chat takes over the screen until it is closed', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
    await openChat(page);
    const panel = page.getByRole('dialog', { name: /AI assistant/ });
    await expect(panel).toBeInViewport({ ratio: 1 });

    // The page behind is locked: it cannot scroll and its controls are out of reach.
    await expect(page.locator('body')).toHaveCSS('position', 'fixed');
    const menuButton = page.getByRole('button', { name: 'Menu' });
    expect(await menuButton.evaluate((element) => element.closest('[inert]') !== null)).toBe(true);
    await page.getByLabel('Your message').fill('Hello');
    await page.getByLabel('Your message').blur(); // the keyboard closing
    await page.mouse.wheel(0, 600);
    await expect(panel).toBeInViewport({ ratio: 1 });
    await page.getByLabel('Your message').focus(); // typing again
    await expect(panel).toBeInViewport({ ratio: 1 });
    await expect(page.locator('body')).toHaveCSS('position', 'fixed');

    // Closing gives the page back, at the same scroll position.
    await page.getByRole('button', { name: 'Close chat' }).click();
    await expect(panel).toBeHidden();
    await expect(page.locator('body')).not.toHaveCSS('position', 'fixed');
    expect(await menuButton.evaluate((element) => element.closest('[inert]') !== null)).toBe(false);
    expect(await page.evaluate(() => Math.round(window.scrollY))).toBe(900);
  });

  test('Tab stays inside the chat', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'Tab skips links in Safari by default');
    await page.goto('/');
    await openChat(page);
    const panel = page.getByRole('dialog', { name: /AI assistant/ });
    for (let i = 0; i < 8; i += 1) {
      await page.keyboard.press('Tab');
      expect(await panel.evaluate((element) => element.contains(document.activeElement))).toBe(true);
    }
  });
});

test('on a computer the page stays usable while the chat is open', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await openChat(page);
  await expect(page.getByRole('dialog', { name: /AI assistant/ })).toBeVisible();
  await expect(page.locator('body')).not.toHaveCSS('position', 'fixed');
  await expect(page.getByRole('button', { name: 'Menu' })).toBeVisible();
});
