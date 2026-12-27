import { useEffect, useState } from 'react'
import { Outlet } from 'react-router'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import styles from './Layout.module.scss'

export function AppLayout() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <div className={styles.layout}>
      {open && (
        <button
          className={styles.backdrop}
          aria-label="Close menu overlay"
          onClick={() => setOpen(false)}
        />
      )}
      <Sidebar open={open} close={() => setOpen(false)} />
      <div className={styles.content}>
        <Header openMenu={() => setOpen(true)} menuOpen={open} />
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
