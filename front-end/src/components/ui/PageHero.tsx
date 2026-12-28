import type { ReactNode } from 'react'
import styles from './PageHero.module.css'

type Props = {
  title: ReactNode
  /** Petite ligne au-dessus du titre (date, rubrique…). */
  eyebrow?: ReactNode
  /** Visuel à gauche du titre (ex. avatar sur le profil). */
  media?: ReactNode
  /** Contenu sous le titre : filtres, actions… */
  children?: ReactNode
  /** Laisse de la place pour que le contenu suivant chevauche le bandeau (comme sur l'accueil). */
  overlap?: boolean
  titleId?: string
}

/** Bandeau terracotta en haut des pages. */
export function PageHero({ title, eyebrow, media, children, overlap = false, titleId }: Props) {
  return (
    <section className={`${styles.hero} ${overlap ? styles.overlap : ''}`} aria-labelledby={titleId}>
      <div className={`${styles.inner} ${media ? styles.withMedia : ''}`}>
        {media && <div className={styles.media}>{media}</div>}
        <div className={styles.text}>
          {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
          <h1 id={titleId} className={styles.title}>
            {title}
          </h1>
          {children}
        </div>
      </div>
    </section>
  )
}
