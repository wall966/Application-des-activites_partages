import { Link } from 'react-router'
import { Avatar } from '../../components/ui/Avatar'
import { Button } from '../../components/ui/Button'
import { PassionTag } from '../../components/ui/PassionTag'
import type { User } from '../../mocks/data'
import { useStore } from '../../mocks/store'
import styles from './PersonCard.module.css'

type Props = {
  user: User
  /** Affiche les passions communes en étiquettes (page Découvrir). */
  showSharedTags?: boolean
}

/** Carte d'une personne : passions en commun + bouton Suivre. */
export function PersonCard({ user, showSharedTags = false }: Props) {
  const store = useStore()
  const shared = store.sharedPassions(user)
  const total = store.currentUser.passions.length
  const ratio = total > 0 ? Math.min(shared.length / total, 1) : 0
  const following = store.following.has(user.username)

  return (
    <li className={styles.card}>
      <div className={styles.who}>
        <Avatar name={user.name} tone={user.avatarTone} />
        <div className={styles.identity}>
          <Link to={`/profil/${user.username}`} className={styles.name}>
            {user.name}
          </Link>
          <p className={styles.shared}>
            {shared.length} passion{shared.length > 1 ? 's' : ''} en commun
            {showSharedTags && ` · ${user.city}`}
          </p>
        </div>
      </div>

      {showSharedTags && shared.length > 0 && (
        <ul className={styles.tags} aria-label="Passions en commun">
          {shared.map((p) => (
            <li key={p.slug}>
              <PassionTag passion={p} />
            </li>
          ))}
        </ul>
      )}

      {/* Jauge décorative : l'information est déjà dans le texte ci-dessus */}
      <div className={styles.gauge} aria-hidden="true">
        <div className={styles.gaugeFill} style={{ width: `${ratio * 100}%` }} />
      </div>

      <Button
        variant={following ? 'ghost' : 'secondary'}
        block
        aria-pressed={following}
        aria-label={`Suivre ${user.name}`}
        onClick={() => store.toggleFollow(user.username)}
      >
        {following ? 'Suivi' : 'Suivre'}
      </Button>
    </li>
  )
}
