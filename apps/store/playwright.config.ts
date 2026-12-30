
import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
    testDir: './src/shared/tests/e2e',

    fullyParallel: true,

    reporter: 'list',

    use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
        headless: false,
        baseURL: 'http://localhost:3001',
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
    },

    webServer: {
        command: 'pnpm dev -- --port 3001',
        url: 'http://localhost:3001',
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
    },
})
