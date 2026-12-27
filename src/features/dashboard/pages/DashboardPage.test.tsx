import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { ThemeProvider } from '@/shared/components/layout/ThemeProvider'
import { AppLayout } from '@/shared/components/layout/AppLayout'
import { DashboardPage } from './DashboardPage'

function renderDashboard() {
  return render(
    <ThemeProvider>
      <MemoryRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/vocabulary" element={<p>Vocabulary page</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </ThemeProvider>,
  )
}

describe('Dashboard', () => {
  it('renders the main learning sections', () => {
    renderDashboard()
    for (const title of [
      'Hello, Arthur! 👋',
      'Choose a Module',
      'Your Learning Progress',
      "Today's Goal",
    ]) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument()
    }
    expect(screen.getByText('1,250')).toBeInTheDocument()
    expect(
      screen.getByText('Small steps every day lead to big results.'),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('progressbar', { name: "Today's goal" }),
    ).toHaveAttribute('aria-valuenow', '20')
  })

  it('changes and remembers the theme across mounts', async () => {
    const user = userEvent.setup()
    const view = renderDashboard()
    await user.click(screen.getByRole('switch', { name: 'Dark Mode' }))
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(localStorage.getItem('arthur-theme')).toBe('dark')
    view.unmount()
    renderDashboard()
    expect(screen.getByRole('switch', { name: 'Dark Mode' })).toBeChecked()
    await user.click(screen.getByRole('switch', { name: 'Dark Mode' }))
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
  })

  it('opens and closes the mobile menu and navigates', async () => {
    const user = userEvent.setup()
    renderDashboard()
    const open = screen.getByRole('button', { name: 'Open menu' })
    await user.click(open)
    expect(open).toHaveAttribute('aria-expanded', 'true')
    await user.keyboard('{Escape}')
    expect(open).toHaveAttribute('aria-expanded', 'false')
    await user.click(open)
    await user.click(screen.getByRole('button', { name: 'Close menu overlay' }))
    expect(open).toHaveAttribute('aria-expanded', 'false')
    await user.click(open)
    await user.click(
      within(
        screen.getByRole('navigation', { name: 'Main navigation' }),
      ).getByRole('link', { name: 'Vocabulary' }),
    )
    expect(screen.getByText('Vocabulary page')).toBeInTheDocument()
    expect(open).toHaveAttribute('aria-expanded', 'false')
  })
})
