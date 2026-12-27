import {
  House,
  BookMarked,
  Dumbbell,
  ChartNoAxesCombined,
  UserRound,
} from 'lucide-react'
import { NavLink, useLocation } from 'react-router'
import styles from './MobileNav.module.scss'

const practicePaths = [
  '/practice',
  '/grammar',
  '/listening',
  '/speaking',
  '/toeic',
  '/quizzes',
  '/review',
]
const tabs = [
  { label: 'Home', path: '/', icon: House },
  { label: 'Words', path: '/vocabulary', icon: BookMarked },
  { label: 'Practice', path: '/practice', icon: Dumbbell },
  { label: 'Progress', path: '/progress', icon: ChartNoAxesCombined },
  { label: 'Profile', path: '/profile', icon: UserRound },
]

export function MobileNav() {
  const { pathname } = useLocation()
  return (
    <nav className={styles.nav} aria-label="Mobile navigation">
      {tabs.map(({ label, path, icon: Icon }) => {
        const active =
          pathname === path ||
          (path === '/practice' &&
            (practicePaths.includes(pathname) ||
              pathname.startsWith('/practice/'))) ||
          (path === '/profile' &&
            (pathname === '/settings' || pathname.startsWith('/profile/')))
        return (
          <NavLink
            key={path}
            to={path}
            end={path === '/' || path === '/vocabulary'}
            aria-current={active ? 'page' : undefined}
            className={styles.tab + (active ? ' ' + styles.active : '')}
          >
            <Icon size={22} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        )
      })}
    </nav>
  )
}
