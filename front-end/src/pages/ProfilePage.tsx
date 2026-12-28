import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { Avatar } from '../components/ui/Avatar'
import { Button } from '../components/ui/Button'
import { buttonClass } from '../components/ui/buttonClass'
import { Card } from '../components/ui/Card'
import { EmptyState } from '../components/ui/EmptyState'
import { Menu } from '../components/ui/Menu'
import { PageHero } from '../components/ui/PageHero'
import { PassionTag } from '../components/ui/PassionTag'
import { PostCard } from '../features/feed/PostCard'
import { BlockDialog } from '../features/moderation/BlockDialog'
import { ReportDialog } from '../features/moderation/ReportDialog'
import { passionKinds } from '../mocks/data'
import { useStore } from '../mocks/store'
import styles from './ProfilePage.module.css'

export function ProfilePage() {
  const { username = '' } = useParams()
  const store = useStore()
  const user = store.getUser(username)
  const [dialog, setDialog] = useState<'report' | 'block' | null>(null)

  if (!user) {
    return (
      <div className="container container-narrow">
        <EmptyState title="Ce profil n'existe pas">
          <p>Le compte a peut-être été supprimé ou l'adresse est incorrecte.</p>
          <Link to="/decouvrir" className={buttonClass('primary')}>
            Découvrir des personnes
          </Link>
        </EmptyState>
      </div>
    )
  }

  const isMe = user.username === store.currentUser.username
  const isBlocked = store.blocked.has(user.username)
  const isFollowing = store.following.has(user.username)
  const sharedSlugs = new Set(store.sharedPassions(user).map((p) => p.slug))
  const posts = store.posts
    .filter((p) => p.author === user.username)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  // Les compteurs viendront de l'API ; on ajoute l'effet de mon propre clic sur « Suivre »
  const followers = user.followers + (isFollowing ? 1 : 0)
  const followingCount = isMe ? store.following.size : user.following

  return (
    <>
      <PageHero
        overlap
        titleId="profile-title"
        media={<Avatar name={user.name} tone={user.avatarTone} size="lg" />}
        eyebrow={`@${user.username} · ${user.city}`}
        title={user.name}
      >
        <p className={styles.bio}>{user.bio}</p>
        <dl className={styles.stats}>
          <div>
            <dt>Posts</dt>
            <dd>{posts.length}</dd>
          </div>
          <div>
            <dt>Abonnés</dt>
            <dd>{followers}</dd>
          </div>
          <div>
            <dt>Abonnements</dt>
            <dd>{followingCount}</dd>
          </div>
        </dl>
        <div className={styles.actions}>
          {isMe ? (
            <Link to="/parametres" className={buttonClass('onPrimary')}>
              Modifier le profil
            </Link>
          ) : isBlocked ? (
            <Button variant="onPrimary" onClick={() => store.unblock(user.username)}>
              Débloquer
            </Button>
          ) : (
            <>
              <Button
                variant="onPrimary"
                aria-pressed={isFollowing}
                aria-label={`Suivre ${user.name}`}
                onClick={() => store.toggleFollow(user.username)}
              >
                {isFollowing ? 'Suivi' : 'Suivre'}
              </Button>
              <div className={styles.menu}>
                <Menu
                  label="Options du profil"
                  items={[
                    { label: 'Signaler le profil', onSelect: () => setDialog('report') },
                    { label: `Bloquer ${user.name}`, onSelect: () => setDialog('block'), danger: true },
                  ]}
                />
              </div>
            </>
          )}
        </div>
      </PageHero>

      <div className="container overlap stack">
        <Card as="section" title="Passions" titleId="passions-title">
          {passionKinds.map(({ kind, label }) => {
            const list = user.passions.map((slug) => store.getPassion(slug)!).filter((p) => p.kind === kind)
            if (list.length === 0) return null
            return (
              <div key={kind} className={styles.group}>
                <h3 className={styles.groupTitle}>{label}</h3>
                <ul className={styles.tags}>
                  {list.map((p) => (
                    <li key={p.slug} className={styles.tagItem}>
                      <PassionTag passion={p} size="md" />
                      {!isMe && sharedSlugs.has(p.slug) && <span className={styles.common}>en commun</span>}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </Card>

        <section aria-labelledby="profile-posts-title">
          <h2 id="profile-posts-title" className={styles.sectionTitle}>
            {isMe ? 'Mes posts' : `Posts de ${user.name}`}
          </h2>
          {isBlocked ? (
            <EmptyState title={`Tu as bloqué ${user.name}`}>
              <p>Ses posts sont masqués. Débloque cette personne pour les voir à nouveau.</p>
            </EmptyState>
          ) : posts.length === 0 ? (
            <EmptyState title="Aucun post pour l'instant">
              {isMe && (
                <Link to="/publier" className={buttonClass('primary')}>
                  Publier mon premier post
                </Link>
              )}
            </EmptyState>
          ) : (
            <div className={styles.posts}>
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </section>
      </div>

      {!isMe && (
        <>
          <ReportDialog open={dialog === 'report'} onClose={() => setDialog(null)} target={`le profil de ${user.name}`} />
          <BlockDialog
            open={dialog === 'block'}
            onClose={() => setDialog(null)}
            onConfirm={() => store.block(user.username)}
            name={user.name}
          />
        </>
      )}
    </>
  )
}
