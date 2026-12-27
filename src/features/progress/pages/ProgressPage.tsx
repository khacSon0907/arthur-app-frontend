import { LearningProgress, Statistics } from '@/features/dashboard'
import styles from '@/shared/components/SectionPage.module.scss'

export function ProgressPage() {
  return (
    <section className={styles.page}>
      <h1>Progress</h1>
      <Statistics />
      <LearningProgress />
    </section>
  )
}
