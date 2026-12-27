import { defineConfig } from '@playwright/test'

const widths = [360, 390, 430, 768, 1440]
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  workers: 1,
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:4173', browserName: 'chromium' },
  projects: widths.map((width) => ({
    name: String(width),
    use: { viewport: { width, height: width < 768 ? 850 : 900 } },
  })),
  webServer: {
    command:
      'node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: false,
    timeout: 30000,
  },
})
