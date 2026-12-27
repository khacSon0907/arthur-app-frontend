import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { ThemeProvider } from '@/shared/components/layout/ThemeProvider'
import { AppLayout } from '@/shared/components/layout/AppLayout'
import { PracticePage } from '@/features/practice'
import { ProfilePage } from '@/features/profile'
import { DashboardPage } from './DashboardPage'

function renderDashboard() {
  return render(
    <ThemeProvider>
      <MemoryRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/vocabulary" element={<p>Vocabulary page</p>} />
            <Route path="/practice/grammar" element={<p>Grammar page</p>} />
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

  it('changes and remembers the theme through Profile', async () => {
    const user = userEvent.setup()
    const view = renderDashboard()
    await user.click(
      within(
        screen.getByRole('navigation', { name: 'Mobile navigation' }),
      ).getByRole('link', { name: 'Profile' }),
    )
    await user.click(
      within(screen.getByRole('main')).getByRole('switch', {
        name: 'Dark Mode',
      }),
    )
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(localStorage.getItem('arthur-theme')).toBe('dark')
    view.unmount()
    renderDashboard()
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    await user.click(
      within(
        screen.getByRole('navigation', { name: 'Mobile navigation' }),
      ).getByRole('link', { name: 'Profile' }),
    )
    const toggle = within(screen.getByRole('main')).getByRole('switch', {
      name: 'Dark Mode',
    })
    expect(toggle).toBeChecked()
    await user.click(toggle)
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
  })

  it('navigates with bottom tabs and opens practice links', async () => {
    const user = userEvent.setup()
    renderDashboard()
    const nav = within(
      screen.getByRole('navigation', { name: 'Mobile navigation' }),
    )
    expect(nav.getAllByRole('link')).toHaveLength(5)
    expect(nav.getByRole('link', { name: 'Home' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    await user.click(nav.getByRole('link', { name: 'Words' }))
    expect(screen.getByText('Vocabulary page')).toBeInTheDocument()
    await user.click(nav.getByRole('link', { name: 'Practice' }))
    expect(
      screen.getByRole('heading', { name: 'Practice' }),
    ).toBeInTheDocument()
    await user.click(
      within(screen.getByRole('main')).getByRole('link', { name: 'Grammar' }),
    )
    expect(screen.getByText('Grammar page')).toBeInTheDocument()
    expect(nav.getByRole('link', { name: 'Practice' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  })
})
