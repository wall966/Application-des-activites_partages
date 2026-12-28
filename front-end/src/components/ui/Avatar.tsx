import styles from './Avatar.module.css'

export type AvatarTone = 'sky' | 'peach' | 'ochre' | 'navy'

type Props = {
  name: string
  tone?: AvatarTone
  size?: 'sm' | 'md' | 'lg'
  /** Image de profil ; à défaut, les initiales sont affichées. */
  src?: string
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join('')
}

/** Décoratif : le nom est toujours écrit à côté, donc l'avatar est masqué aux lecteurs d'écran. */
export function Avatar({ name, tone = 'sky', size = 'md', src }: Props) {
  const classes = `${styles.avatar} ${styles[tone]} ${styles[size]}`
  if (src) return <img className={classes} src={src} alt="" />
  return (
    <span className={classes} aria-hidden="true">
      {initials(name)}
    </span>
  )
}
