import { Settings } from 'lucide-react'
import { NavLink } from 'react-router'
import { ThemeToggle } from '@/shared/components/layout/ThemeToggle'
import styles from '@/shared/components/SectionPage.module.scss'

export function ProfilePage() {
  return (
    <section className={styles.page}>
      <h1>Profile</h1>
      <div className={styles.links}>
        <NavLink to="/profile/settings" className={styles.link}>
          <Settings size={22} />
          <span>Settings</span>
        </NavLink>
        <div className={styles.link}>
          <ThemeToggle />
        </div>
      </div>
    </section>
  )
}
