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

test('navigation matches the viewport', async ({ page }, testInfo) => {
  await page.goto('/')
  const mobile = Number(testInfo.project.name) <= 768
  const tabs = page.getByRole('navigation', { name: 'Mobile navigation' })
  const sidebar = page.getByRole('navigation', { name: 'Main navigation' })
  if (mobile) {
    await expect(sidebar).toBeHidden()
    await expect(tabs).toBeVisible()
    await expect(tabs.getByRole('link')).toHaveCount(5)
    await expect(tabs.getByRole('link', { name: 'Home' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    await tabs.getByRole('link', { name: 'Words' }).click()
    await expect(page).toHaveURL(/\/vocabulary$/)
    await tabs.getByRole('link', { name: 'Practice' }).click()
    await expect(page.getByRole('heading', { name: 'Practice' })).toBeVisible()
    for (const name of [
      'Grammar',
      'Listening',
      'Speaking',
      'TOEIC Practice',
      'Quizzes',
      'Review',
    ]) {
      await expect(
        page.getByRole('main').getByRole('link', { name }),
      ).toBeVisible()
    }
    await page.getByRole('main').getByRole('link', { name: 'Grammar' }).click()
    await expect(page).toHaveURL(/\/practice\/grammar$/)
    await expect(tabs.getByRole('link', { name: 'Practice' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    await tabs.getByRole('link', { name: 'Progress' }).click()
    await expect(
      page.getByRole('heading', { name: 'Progress', exact: true }),
    ).toBeVisible()
    await tabs.getByRole('link', { name: 'Profile' }).click()
    await page.getByRole('main').getByRole('link', { name: 'Settings' }).click()
    await expect(page).toHaveURL(/\/profile\/settings$/)
  } else {
    await expect(tabs).toBeHidden()
    await expect(sidebar).toBeVisible()
    await sidebar.getByRole('link', { name: 'Vocabulary' }).click()
    await expect(page).toHaveURL(/\/vocabulary$/)
  }
})

test('dark mode persists after reload', async ({ page }, testInfo) => {
  await page.goto('/')
  const mobile = Number(testInfo.project.name) <= 768
  if (mobile)
    await page
      .getByRole('navigation', { name: 'Mobile navigation' })
      .getByRole('link', { name: 'Profile' })
      .click()
  const toggle = mobile
    ? page.getByRole('main').getByRole('switch', { name: 'Dark Mode' })
    : page.getByRole('switch', { name: 'Dark Mode' })
  await toggle.click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await toggle.click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
})
