import { defineConfig, devices } from '@playwright/test'
import { existsSync } from 'node:fs'

// Locally this runs on Chromium (WebKit is not installed in every environment).
// CI sets PW_BROWSER=webkit so iPad Safari behaviour is what actually gets tested.
const webkit = process.env.PW_BROWSER === 'webkit'
const base = webkit ? devices['iPad Pro 11'] : devices['Desktop Chrome']

// Sandboxed dev environments ship a pre-installed Chromium whose build may differ from this
// Playwright version's default. Use it when present; CI installs its own browsers.
const localChromium = '/opt/pw-browsers/chromium'
const launchOptions =
  !webkit && !process.env.CI && existsSync(localChromium)
    ? { executablePath: localChromium, args: ['--no-sandbox'] }
    : {}

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: 'http://localhost:4173', trace: 'retain-on-failure', launchOptions },
  projects: [
    {
      name: 'ipad-landscape',
      use: { ...base, viewport: { width: 1180, height: 820 }, hasTouch: true },
    },
    {
      name: 'ipad-portrait',
      use: { ...base, viewport: { width: 820, height: 1180 }, hasTouch: true },
    },
    { name: 'desktop', use: { ...base, viewport: { width: 1440, height: 900 }, hasTouch: false } },
  ],
  webServer: [
    {
      command: 'pnpm exec vite preview --port 4173',
      url: 'http://localhost:4173',
      reuseExistingServer: !process.env.CI,
    },
    {
      command: 'pnpm exec vite preview --outDir storybook-static --port 6006',
      url: 'http://localhost:6006',
      reuseExistingServer: !process.env.CI,
    },
  ],
})
