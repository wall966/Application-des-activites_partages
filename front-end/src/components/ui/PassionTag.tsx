import type { ButtonHTMLAttributes } from 'react'
import type { Passion } from '../../mocks/data'
import styles from './PassionTag.module.css'

/** Étiquette de passion (lecture seule), teintée selon la passion. */
export function PassionTag({ passion, size = 'sm' }: { passion: Passion; size?: 'sm' | 'md' }) {
  return <span className={`${styles.tag} ${styles[passion.tone]} ${styles[size]}`}>{passion.name}</span>
}

type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  passion: Passion
  selected: boolean
}

/** Pastille sélectionnable sur fond clair (formulaires, filtres). */
export function PassionChip({ passion, selected, className, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={[styles.chip, className].filter(Boolean).join(' ')}
      {...props}
    >
      <span className={`${styles.dot} ${styles[`dot-${passion.tone}`]}`} aria-hidden="true" />
      {passion.name}
    </button>
  )
}
