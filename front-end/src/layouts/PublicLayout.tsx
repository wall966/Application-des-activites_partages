import { Link, Outlet } from 'react-router'
import { Logo } from '../components/brand/Logo'
import { buttonClass } from '../components/ui/buttonClass'
import styles from './PublicLayout.module.css'

/** Pages accessibles sans être connecté (pages légales, 404). */
export function PublicLayout() {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link to="/" aria-label="Accueil" className={styles.brand}>
            <Logo />
          </Link>
          <Link to="/connexion" className={buttonClass('ghost')}>
            Se connecter
          </Link>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}
