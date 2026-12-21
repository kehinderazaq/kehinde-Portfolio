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
