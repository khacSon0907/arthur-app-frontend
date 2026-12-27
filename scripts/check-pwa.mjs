import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium } from '@playwright/test'
import { preview } from 'vite'

const manifest = JSON.parse(await readFile('dist/manifest.webmanifest', 'utf8'))
assert.equal(manifest.name, 'Arthur-App')
assert.equal(manifest.short_name, 'Arthur')
assert.equal(manifest.display, 'standalone')
assert.equal(manifest.start_url, '/')
assert.equal(manifest.scope, '/')
assert.equal(manifest.theme_color, '#6257ED')
assert.equal(manifest.background_color, '#F8F7FF')
for (const [name, size] of [
  ['icon-192.png', 192],
  ['icon-512.png', 512],
  ['maskable-512.png', 512],
  ['apple-touch-icon.png', 180],
]) {
  const png = await readFile('dist/icons/' + name)
  assert.equal(png.readUInt32BE(16), size)
  assert.equal(png.readUInt32BE(20), size)
}
const server = await preview({
  preview: { host: '127.0.0.1', port: 4188, strictPort: true },
})
let browser
try {
  browser = await chromium.launch()
  const context = await browser.newContext({
    viewport: { width: 390, height: 850 },
  })
  const page = await context.newPage()
  await page.goto('http://127.0.0.1:4188/')
  await page.getByRole('heading', { name: 'Hello, Arthur! 👋' }).waitFor()
  await page.evaluate(() =>
    Promise.race([
      navigator.serviceWorker.ready.then(() => true),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Service worker timed out')), 30000),
      ),
    ]),
  )
  await page.reload()
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller))
  await context.setOffline(true)
  await page.goto('http://127.0.0.1:4188/practice')
  await page.getByRole('heading', { name: 'Practice', exact: true }).waitFor()
  console.log(
    'PWA manifest, icons, service worker and offline navigation passed',
  )
  await context.close()
} finally {
  await browser?.close()
  server.httpServer.close()
}
