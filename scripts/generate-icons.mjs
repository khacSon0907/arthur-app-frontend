import { chromium } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const source = await readFile(
  new URL('../public/icons/icon.svg', import.meta.url),
  'utf8',
)
const dir = new URL('../public/icons/', import.meta.url)
const browser = await chromium.launch()
try {
  for (const [name, size, maskable] of [
    ['icon-192.png', 192, false],
    ['icon-512.png', 512, false],
    ['maskable-512.png', 512, true],
    ['apple-touch-icon.png', 180, true],
  ]) {
    const page = await browser.newPage({
      viewport: { width: size, height: size },
      deviceScaleFactor: 1,
    })
    const svg = maskable ? source.replace(' rx="104"', '') : source
    await page.setContent(
      '<style>html,body{margin:0;width:100%;height:100%}svg{display:block;width:100%;height:100%}</style>' +
        svg,
    )
    await page.screenshot({
      path: fileURLToPath(new URL(name, dir)),
      omitBackground: true,
    })
    await page.close()
  }
} finally {
  await browser.close()
}
