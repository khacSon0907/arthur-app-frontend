import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import landscape from '@/assets/landscape.svg'
import {
  GoalAndQuote,
  LearningProgress,
  ModulePicker,
  Statistics,
} from '../components/DashboardCards'
import styles from '../components/Dashboard.module.scss'

export function DashboardPage() {
  return (
    <div className={styles.dashboard}>
      <section className={styles.hero}>
        <img className={styles.heroArt} src={landscape} alt="" />
        <div className={styles.heroContent}>
          <h1>Hello, Arthur! 👋</h1>
          <p>Ready to continue your English learning journey?</p>
          <Link to="/vocabulary" className={styles.primaryButton}>
            Continue Learning <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      <Statistics />
      <ModulePicker />
      <div className={styles.bottomGrid}>
        <LearningProgress />
        <GoalAndQuote />
      </div>
    </div>
  )
}
