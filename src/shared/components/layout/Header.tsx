import { useEffect, useRef, useState } from 'react'
import { Bell, Menu, Search, X } from 'lucide-react'
import { Link } from 'react-router'
import { navigation } from '@/shared/navigation'
import avatar from '@/assets/avatar.svg'
import styles from './Layout.module.scss'

export function Header({
  openMenu,
  menuOpen,
}: {
  openMenu: () => void
  menuOpen: boolean
}) {
  const input = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [notifications, setNotifications] = useState(false)
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        input.current?.focus()
      }
      if (event.key === 'Escape') {
        setQuery('')
        setNotifications(false)
        input.current?.blur()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const results = navigation.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase().trim()),
  )
  return (
    <header className={styles.header}>
      <button
        className={styles.menuButton}
        onClick={openMenu}
        aria-label="Open menu"
        aria-expanded={menuOpen}
        aria-controls="app-sidebar"
      >
        <Menu size={23} />
      </button>
      <div className={styles.searchBox}>
        <Search size={19} aria-hidden="true" />
        <input
          ref={input}
          aria-label="Search modules"
          placeholder="Search anything..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query ? (
          <button aria-label="Clear search" onClick={() => setQuery('')}>
            <X size={16} />
          </button>
        ) : (
          <kbd>Ctrl K</kbd>
        )}
        {query && (
          <div className={styles.searchResults}>
            {results.length ? (
              results.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setQuery('')}
                >
                  {item.label}
                </Link>
              ))
            ) : (
              <span>No modules found</span>
            )}
          </div>
        )}
      </div>
      <div className={styles.headerActions}>
        <div className={styles.notificationWrap}>
          <button
            className={styles.bellButton}
            aria-label="Notifications, 3 unread"
            aria-expanded={notifications}
            onClick={() => setNotifications((v) => !v)}
          >
            <Bell size={22} />
            <span>3</span>
          </button>
          {notifications && (
            <div className={styles.notificationPanel}>
              You have 3 unread notifications.
            </div>
          )}
        </div>
        <div className={styles.avatar}>
          <img src={avatar} alt="Arthur's avatar" />
          <span>Arthur</span>
        </div>
      </div>
    </header>
  )
}
