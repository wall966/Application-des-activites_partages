import logoUrl from '../../assets/logo.png'
import styles from './Logo.module.css'

/** Nom provisoire de l'application : à changer ici quand la marque sera fixée. */
export const APP_NAME = 'Walyzon'

export function Logo() {
  return (
    <span className={styles.logo}>
      <img className={styles.mark} src={logoUrl} alt="" width="600" height="281" />
      <span className={styles.name}>{APP_NAME}</span>
    </span>
  )
}
