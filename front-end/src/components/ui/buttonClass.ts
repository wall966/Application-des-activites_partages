import styles from './Button.module.css'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'onPrimary' | 'danger'

/** Classes d'un bouton, réutilisables sur un <Link> qui doit ressembler à un bouton. */
export function buttonClass(variant: ButtonVariant = 'primary', options: { block?: boolean; className?: string } = {}) {
  return [styles.button, styles[variant], options.block && styles.block, options.className].filter(Boolean).join(' ')
}
