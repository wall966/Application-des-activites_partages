import type { HTMLAttributes, ReactNode } from 'react'
import styles from './Card.module.css'

type Props = HTMLAttributes<HTMLElement> & {
  as?: 'section' | 'div' | 'article' | 'li' | 'aside'
  /** Titre de la carte (h2). */
  title?: ReactNode
  description?: ReactNode
  titleId?: string
}

/** Carte blanche à bord arrondi, le bloc de base de toutes les pages. */
export function Card({ as: Tag = 'div', title, description, titleId, className, children, ...props }: Props) {
  return (
    <Tag
      className={[styles.card, className].filter(Boolean).join(' ')}
      aria-labelledby={title && titleId ? titleId : undefined}
      {...props}
    >
      {title && (
        <header className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          {description && <p className={styles.description}>{description}</p>}
        </header>
      )}
      {children}
    </Tag>
  )
}
