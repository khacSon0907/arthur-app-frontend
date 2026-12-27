import { Moon, Sun } from 'lucide-react'
import { useTheme } from './theme'
import styles from './Layout.module.scss'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return (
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
  )
}
