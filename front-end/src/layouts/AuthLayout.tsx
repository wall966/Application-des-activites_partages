import { Link, Outlet } from 'react-router'
import { Logo } from '../components/brand/Logo'
import styles from './AuthLayout.module.css'

const samplePassions = ['Randonnée', 'Céramique', 'Jazz', 'Photo', 'Cuisine', 'Escalade']

/** Mise en page des écrans de compte : bandeau de marque + carte formulaire. */
export function AuthLayout() {
  return (
    <div className={styles.page}>
      <aside className={styles.brand}>
        <Link to="/connexion" className={styles.logo} aria-label="Walyzon">
          <Logo />
        </Link>
        <p className={styles.tagline}>Rencontre des gens qui partagent tes passions.</p>
        <ul className={styles.passions} aria-hidden="true">
          {samplePassions.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </aside>
      <main className={styles.main}>
        <div className={styles.card}>
          <Outlet />
        </div>
        <p className={styles.legal}>
          <Link to="/cgu">Conditions d'utilisation</Link> · <Link to="/confidentialite">Confidentialité</Link>
        </p>
      </main>
    </div>
  )
}
