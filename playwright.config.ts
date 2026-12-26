import { defineConfig } from '@playwright/test'
const external = process.env.ATLAS_URL
const baseURL = external || 'http://127.0.0.1:4197/math-atlas/'
export default defineConfig({
  testDir: 'tests/ui',
  timeout: 45000,
  workers: 2,
  reporter: 'list',
  forbidOnly: !!process.env.CI,
  use: {
    baseURL,
    actionTimeout: 7000,
    viewport: { width: 1366, height: 900 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: ['chromium', 'firefox', 'webkit'].map((name) => ({
    name,
    use: { browserName: name as 'chromium' | 'firefox' | 'webkit' },
  })),
  webServer: external
    ? undefined
    : {
        command: 'npm run preview -- --host 127.0.0.1 --port 4197 --base=/math-atlas/ --strictPort',
        url: baseURL,
        reuseExistingServer: false,
      },
})
