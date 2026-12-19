/**
 * Playwright configuration for MAXWISS.
 *
 * The viewport matrix covers small phones through ultrawide desktop screens.
 * Tests run against the production preview unless a base URL is provided.
 */
import { defineConfig } from '@playwright/test'

/**
 * Optional Chromium executable path.
 *
 * Some controlled environments provide a maintained browser binary instead of
 * allowing Playwright to download one.
 */
const chromiumExecutablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH

/**
 * Optional external base URL.
 *
 * When set, Playwright tests that deployment and does not start a local server.
 */
const externalBaseUrl = process.env.PLAYWRIGHT_BASE_URL

// Export the complete browser test configuration.
export default defineConfig({
  // Tests live beside the application source in a dedicated folder.
  testDir: './tests',

  // CI uses the GitHub reporter while local runs use a readable list.
  reporter: process.env.CI ? 'github' : 'list',

  // Snapshot names stay stable across operating systems.
  snapshotPathTemplate: '{testDir}/{testFileName}-snapshots/{arg}-{projectName}{ext}',

  // Shared browser settings apply to every viewport project.
  use: {
    // Local tests use the Vite preview server by default.
    baseURL: externalBaseUrl ?? 'http://127.0.0.1:4173',

    // Screenshots and traces are retained only when a test fails.
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',

    // The optional executable path supports controlled browser environments.
    launchOptions: chromiumExecutablePath
      ? {
          executablePath: chromiumExecutablePath,
        }
      : undefined,
  },

  // Viewport projects cover the complete responsive range.
  projects: [
    {
      name: 'small-phone-320',
      use: {
        viewport: { width: 320, height: 720 },
        deviceScaleFactor: 2,
        hasTouch: true,
        isMobile: true,
      },
    },
    {
      name: 'phone-390',
      use: {
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        hasTouch: true,
        isMobile: true,
      },
    },
    {
      name: 'tablet-768',
      use: {
        viewport: { width: 768, height: 1024 },
        deviceScaleFactor: 2,
        hasTouch: true,
      },
    },
    {
      name: 'laptop-1024',
      use: {
        viewport: { width: 1024, height: 768 },
      },
    },
    {
      name: 'desktop-1440',
      use: {
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: 'full-hd-1920',
      use: {
        viewport: { width: 1920, height: 1080 },
      },
    },
    {
      name: 'ultrawide-2560',
      use: {
        viewport: { width: 2560, height: 1080 },
      },
    },
  ],

  // The local web server builds first so tests verify production output.
  webServer: externalBaseUrl
    ? undefined
    : {
        command: 'npm run build && npm run preview -- --port 4173 --strictPort',
        url: 'http://127.0.0.1:4173',
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
})
