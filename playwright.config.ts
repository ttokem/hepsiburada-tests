import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60000,
  use: {
    headless: false,
    baseURL: 'https://www.hepsiburada.com',
    viewport: { width: 1280, height: 800 },
  },
});