import { test, expect } from '@playwright/test'

test('dashboard fits the viewport and captures a screenshot', async ({
  page,
}, testInfo) => {
  await page.goto('/')
  await expect(
    page.getByRole('heading', { name: 'Hello, Arthur! 👋' }),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Your Learning Progress' }),
  ).toBeVisible()
  const sizes = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    width: document.documentElement.clientWidth,
  }))
  expect(sizes.scroll).toBeLessThanOrEqual(sizes.width)
  await page.screenshot({
    path: 'artifacts/screenshots/dashboard-' + testInfo.project.name + '.png',
    fullPage: true,
  })
})

test('navigation works and mobile menu dismisses', async ({
  page,
}, testInfo) => {
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  if (Number(testInfo.project.name) < 768) {
    const open = page.getByRole('button', { name: 'Open menu' })
    await expect(nav).toBeHidden()
    await open.click()
    await expect(nav).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(nav).toBeHidden()
    await open.click()
    await page
      .getByRole('button', { name: 'Close menu overlay' })
      .click({ position: { x: Number(testInfo.project.name) - 10, y: 100 } })
    await expect(nav).toBeHidden()
    await open.click()
  }
  await nav.getByRole('link', { name: 'Vocabulary' }).click()
  await expect(page).toHaveURL(/\/vocabulary$/)
  if (Number(testInfo.project.name) < 768) await expect(nav).toBeHidden()
})

test('dark mode persists after reload', async ({ page }, testInfo) => {
  await page.goto('/')
  if (Number(testInfo.project.name) < 768)
    await page.getByRole('button', { name: 'Open menu' }).click()
  const toggle = page.getByRole('switch', { name: 'Dark Mode' })
  await toggle.click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  if (Number(testInfo.project.name) < 768)
    await page.getByRole('button', { name: 'Open menu' }).click()
  await toggle.click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
})
