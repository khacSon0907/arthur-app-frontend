import { NavLink } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { navigation } from '@/shared/navigation'
import styles from '@/shared/components/SectionPage.module.scss'

const paths = [
  '/grammar',
  '/listening',
  '/speaking',
  '/toeic',
  '/quizzes',
  '/review',
]

export function PracticePage() {
  return (
    <section className={styles.page}>
      <h1>Practice</h1>
      <p>Choose a practice activity.</p>
      <div className={styles.links}>
        {navigation
          .filter((item) => paths.includes(item.path))
          .map(({ label, path, icon: Icon }) => (
            <NavLink key={path} to={'/practice' + path} className={styles.link}>
              <Icon size={22} />
              <span>{label}</span>
              <ArrowRight size={18} />
            </NavLink>
          ))}
      </div>
    </section>
  )
}
