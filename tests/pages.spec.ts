import { test, expect } from './fixtures';
import { curatedProjects, portfolioConfig } from '../src/store/portfolioData';

// One loop writes one test per page, so we don't repeat ourselves.
const pages = [
  { path: '/projects', title: 'Work' },
  { path: '/notes', title: 'Notes' },
  { path: '/about', title: 'About' },
  { path: '/experience', title: 'Journey' },
  { path: '/skills', title: 'Toolkit' },
  { path: '/contact', title: 'Contact' },
];

for (const { path, title } of pages) {
  test(`${path} loads with its own title and share preview`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    // What Google, LinkedIn and WhatsApp read when someone shares the link
    const fullTitle = `${title} — Kehinde Razaq`;
    await expect(page).toHaveTitle(fullTitle);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', fullTitle);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/og\.jpg$/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`${path}$`));
  });
}

// Detail pages come from the site's own data, so new projects are tested automatically.
for (const project of curatedProjects) {
  test(`project page: ${project.displayName}`, async ({ page }) => {
    await page.goto(`/project/${project.id}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(project.displayName);
    await expect(page.getByText(project.problem)).toBeVisible();
    for (const result of project.result) {
      await expect(page.getByRole('heading', { name: result, exact: true })).toBeVisible();
    }

    const live = page.getByRole('link', { name: 'Live site' });
    if (project.liveUrl) {
      await expect(live).toHaveAttribute('href', project.liveUrl);
    } else {
      await expect(live).toHaveCount(0);
      await expect(page.getByText('Not public yet')).toBeVisible();
    }
  });
}

for (const job of portfolioConfig.experience) {
  test(`experience page: ${job.company}`, async ({ page }) => {
    await page.goto(`/experience/${job.id}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(job.company);
    await expect(page.getByRole('definition').filter({ hasText: job.title })).toBeVisible();
  });
}

test('unknown address shows the 404 page', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page is not here.');

  await page.getByRole('link', { name: 'Back home' }).click();
  await expect(page).toHaveURL('/');
});
