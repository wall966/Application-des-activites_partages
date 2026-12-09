import { NavLink, Outlet } from 'react-router'
import styles from './AppLayout.module.css'

const links = [
  { to: '/', label: 'Fil' },
  { to: '/decouvrir', label: 'Découvrir' },
  { to: '/parametres', label: 'Paramètres' },
]

export function AppLayout() {
  return (
    <>
      <header className={styles.header}>
        <nav className={styles.nav} aria-label="Navigation principale">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </>
  )
}
