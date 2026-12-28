import { Link } from 'react-router'
import { Avatar } from '../../components/ui/Avatar'
import { Button } from '../../components/ui/Button'
import type { User } from '../../mocks/data'
import { useStore } from '../../mocks/store'
import styles from './PersonRow.module.css'

/** Ligne d'une personne dans une liste (abonnements, abonnés). */
export function PersonRow({ user }: { user: User }) {
  const store = useStore()
  const following = store.following.has(user.username)
  const shared = store.sharedPassions(user).length

  return (
    <li className={styles.row}>
      <Avatar name={user.name} tone={user.avatarTone} />
      <div className={styles.identity}>
        <Link to={`/profil/${user.username}`} className={styles.name}>
          {user.name}
        </Link>
        <p className={styles.meta}>
          @{user.username} · {shared} passion{shared > 1 ? 's' : ''} en commun
        </p>
      </div>
      <Button
        variant={following ? 'ghost' : 'secondary'}
        aria-pressed={following}
        aria-label={`Suivre ${user.name}`}
        onClick={() => store.toggleFollow(user.username)}
      >
        {following ? 'Suivi' : 'Suivre'}
      </Button>
    </li>
  )
}
