import { BookOpen, Trophy } from 'lucide-react'
import { NavLink } from 'react-router'
import { navigation } from '@/shared/navigation'
import trophy from '@/assets/trophy.svg'
import { ThemeToggle } from './ThemeToggle'
import styles from './Layout.module.scss'

export function Sidebar() {
  return (
    <aside className={styles.sidebar} id="app-sidebar">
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
      </div>
      <nav className={styles.nav} aria-label="Main navigation">
        {navigation.map(({ label, path, icon: Icon }, i) => (
          <div key={path} className={i === 8 ? styles.navDivider : undefined}>
            <NavLink
              to={path}
              end={path === '/'}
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
      <ThemeToggle />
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
