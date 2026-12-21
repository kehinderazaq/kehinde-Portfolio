import { test, expect, type Page } from './fixtures';
import { portfolioConfig } from '../src/store/portfolioData';

const fillForm = async (page: Page) => {
  await page.getByLabel('Your name').fill('Test Person');
  await page.getByLabel('Email address').fill('test@example.com');
  await page.getByText('n8n automation / AI agent').click();
  await page.getByLabel('Tell me about it').fill('Hello from Playwright');
};

// page.route() is a "mock": it answers instead of the real API,
// so running tests never sends you a real message.
test('sends the form and says thanks', async ({ page }) => {
  let sent: unknown;
  await page.route('**/api/contact', async (route) => {
    sent = route.request().postDataJSON();
    await route.fulfill({ json: { ok: true } });
  });

  await page.goto('/contact');
  await fillForm(page);
  await page.getByRole('button', { name: 'Send message' }).click();

  await expect(page.getByText('Thanks, your message has been sent.')).toBeVisible();
  expect(sent).toMatchObject({
    name: 'Test Person',
    email: 'test@example.com',
    project: 'n8n automation / AI agent',
    message: 'Hello from Playwright',
  });
});

test('someone hiring can offer a role', async ({ page }) => {
  let sent: { project?: string } = {};
  await page.route('**/api/contact', async (route) => {
    sent = route.request().postDataJSON();
    await route.fulfill({ json: { ok: true } });
  });

  await page.goto('/contact');
  await fillForm(page);
  await page.getByText('Job offer or contract role').click(); // replaces the first choice
  await expect(page.getByRole('radio', { name: 'Job offer or contract role' })).toBeChecked();
  await page.getByRole('button', { name: 'Send message' }).click();

  await expect(page.getByText('Thanks, your message has been sent.')).toBeVisible();
  expect(sent.project).toBe('Job offer or contract role');
});

test('shows the error and an email fallback when sending fails', async ({ page }) => {
  await page.route('**/api/contact', (route) =>
    route.fulfill({ status: 502, json: { error: 'Your message could not be sent.' } }),
  );

  await page.goto('/contact');
  await fillForm(page);
  await page.getByRole('button', { name: 'Send message' }).click();

  await expect(page.getByText('Your message could not be sent.')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Send it from your email app instead' }))
    .toHaveAttribute('href', /^mailto:/);
});

test('an invalid email is stopped before anything is sent', async ({ page }) => {
  let requests = 0;
  await page.route('**/api/contact', (route) => {
    requests += 1;
    return route.fulfill({ json: { ok: true } });
  });

  await page.goto('/contact');
  await fillForm(page);
  const email = page.getByLabel('Email address');
  await email.fill('not-an-email');
  await page.getByRole('button', { name: 'Send message' }).click();

  // The browser itself refuses, and puts the cursor on the bad field
  await expect(email).toBeFocused();
  expect(requests).toBe(0);
});

for (const width of [320, 390]) {
  test(`the email address stays on one line on a ${width}px phone`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/contact');
    const link = page.getByRole('main').getByRole('link', { name: portfolioConfig.email });
    await expect(link).toHaveAttribute('href', `mailto:${portfolioConfig.email}`);

    const lines = await link.evaluate(async (el) => {
      await document.fonts.ready;
      const text = document.createRange();
      text.selectNodeContents(el.firstChild!);
      return text.getClientRects().length; // one box per line of text
    });
    expect(lines).toBe(1);
  });
}

// No mock here: this talks to the real API, which must refuse other websites.
test('the API refuses requests from other sites', async ({ request }) => {
  for (const api of ['/api/contact', '/api/chat']) {
    const response = await request.post(api, { headers: { Origin: 'https://example.com' }, data: {} });
    expect(response.status(), api).toBe(403);
  }
});
