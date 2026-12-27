import { BookOpen, Moon, Sun, Trophy, X } from 'lucide-react'
import { NavLink } from 'react-router'
import { navigation } from '@/shared/navigation'
import trophy from '@/assets/trophy.svg'
import { useTheme } from './theme'
import styles from './Layout.module.scss'

export function Sidebar({ open, close }: { open: boolean; close: () => void }) {
  const { theme, toggleTheme } = useTheme()
  return (
    <aside
      className={styles.sidebar + (open ? ' ' + styles.open : '')}
      id="app-sidebar"
    >
      <div className={styles.brand}>
        <span className={styles.brandIcon}>
          <BookOpen size={25} strokeWidth={2.4} />
        </span>
        <div>
          <strong>Arthur-App</strong>
          <small>
            Learn English
            <br />
            Be Better Today!
          </small>
        </div>
        <button
          className={styles.closeMenu}
          onClick={close}
          aria-label="Close menu"
        >
          <X size={22} />
        </button>
      </div>
      <nav className={styles.nav} aria-label="Main navigation">
        {navigation.map(({ label, path, icon: Icon }, i) => (
          <div key={path} className={i === 8 ? styles.navDivider : undefined}>
            <NavLink
              to={path}
              end={path === '/'}
              onClick={close}
              className={({ isActive }) =>
                styles.navLink + (isActive ? ' ' + styles.active : '')
              }
            >
              <Icon size={21} strokeWidth={1.9} />
              <span>{label}</span>
            </NavLink>
          </div>
        ))}
      </nav>
      <button
        className={styles.themeToggle}
        role="switch"
        aria-checked={theme === 'dark'}
        onClick={toggleTheme}
      >
        {theme === 'dark' ? <Sun size={21} /> : <Moon size={21} />}
        <span>Dark Mode</span>
        <span className={styles.switchTrack}>
          <span />
        </span>
      </button>
      <div className={styles.keepCard}>
        <img src={trophy} alt="" />
        <div>
          <strong>
            <Trophy size={14} /> Keep going!
          </strong>
          <p>You're doing great!</p>
        </div>
      </div>
    </aside>
  )
}
