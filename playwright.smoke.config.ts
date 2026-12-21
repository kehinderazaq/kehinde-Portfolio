import { defineConfig, devices } from '@playwright/test';

// Checks the live site. Use another address with: SITE_URL=https://... npm run test:smoke
export default defineConfig({
  testDir: './tests/smoke',
  retries: 1, // real networks hiccup
  reporter: 'list',
  use: { baseURL: process.env.SITE_URL ?? 'https://www.kehinderazaq.com', trace: 'on-first-retry' },
  projects: [{ name: 'live', use: { ...devices['Desktop Chrome'] } }],
});
