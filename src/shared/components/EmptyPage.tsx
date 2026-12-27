import styles from './EmptyPage.module.scss'

export function EmptyPage({ label }: { label?: string }) {
  return <main className={styles.page}>{label}</main>
}
