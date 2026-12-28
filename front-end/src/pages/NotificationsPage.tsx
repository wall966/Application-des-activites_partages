import { Link } from 'react-router'
import { Avatar } from '../components/ui/Avatar'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHero } from '../components/ui/PageHero'
import { formatRelative } from '../features/feed/format'
import type { Notification } from '../mocks/data'
import { useStore } from '../mocks/store'
import styles from './NotificationsPage.module.css'

const excerpt = (text: string, max = 50) => (text.length > max ? `${text.slice(0, max).trimEnd()}…` : text)

function NotificationItem({ notification }: { notification: Notification }) {
  const store = useStore()
  const from = store.getUser(notification.from)
  if (!from) return null
  const post = notification.postId ? store.posts.find((p) => p.id === notification.postId) : undefined
  const followingBack = store.following.has(from.username)

  const action =
    notification.type === 'like'
      ? 'a aimé ton post'
      : notification.type === 'comment'
        ? 'a commenté ton post'
        : 'a commencé à te suivre'
  const href = post ? `/posts/${post.id}` : `/profil/${from.username}`

  return (
    <li className={`${styles.item} ${notification.read ? '' : styles.unread}`}>
      <Avatar name={from.name} tone={from.avatarTone} />
      <div className={styles.text}>
        <p className={styles.sentence}>
          <Link to={href} className={styles.link}>
            <strong>{from.name}</strong> {action}
            {post && <span className={styles.excerpt}> « {excerpt(post.body)} »</span>}
          </Link>
        </p>
        <p className={styles.time}>
          <time dateTime={notification.createdAt}>{formatRelative(notification.createdAt)}</time>
          {!notification.read && <span className="visually-hidden"> · non lue</span>}
        </p>
      </div>
      {notification.type === 'follow' && !store.blocked.has(from.username) && (
        <Button
          variant={followingBack ? 'ghost' : 'secondary'}
          aria-pressed={followingBack}
          aria-label={`Suivre ${from.name} en retour`}
          onClick={() => store.toggleFollow(from.username)}
        >
          {followingBack ? 'Suivi' : 'Suivre en retour'}
        </Button>
      )}
      {!notification.read && <span className={styles.dot} aria-hidden="true" />}
    </li>
  )
}

export function NotificationsPage() {
  const store = useStore()
  const visible = store.notifications.filter((n) => !store.blocked.has(n.from))
  const unread = visible.filter((n) => !n.read)
  const earlier = visible.filter((n) => n.read)

  return (
    <>
      <PageHero overlap titleId="notifications-title" eyebrow="Notifications" title="Ce qui s'est passé autour de toi">
        {unread.length > 0 && (
          <Button variant="onPrimary" onClick={store.markAllRead}>
            Tout marquer comme lu
          </Button>
        )}
      </PageHero>

      <div className="container container-narrow overlap stack">
        {visible.length === 0 ? (
          <Card>
            <EmptyState title="Aucune notification">
              <p>Les likes, commentaires et nouveaux abonnés apparaîtront ici.</p>
            </EmptyState>
          </Card>
        ) : (
          <>
            {unread.length > 0 && (
              <Card as="section" title={`Nouvelles (${unread.length})`} titleId="notif-new">
                <ul className={styles.list}>
                  {unread.map((n) => (
                    <NotificationItem key={n.id} notification={n} />
                  ))}
                </ul>
              </Card>
            )}
            {earlier.length > 0 && (
              <Card as="section" title="Plus tôt" titleId="notif-earlier">
                <ul className={styles.list}>
                  {earlier.map((n) => (
                    <NotificationItem key={n.id} notification={n} />
                  ))}
                </ul>
              </Card>
            )}
          </>
        )}
      </div>
    </>
  )
}
