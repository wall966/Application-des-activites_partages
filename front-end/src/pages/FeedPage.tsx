import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { buttonClass } from '../components/ui/buttonClass'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHero } from '../components/ui/PageHero'
import { formatToday } from '../features/feed/format'
import { PostCard } from '../features/feed/PostCard'
import { PersonCard } from '../features/people/PersonCard'
import { newPostsByPassion, passionOfTheWeek } from '../mocks/data'
import { useStore } from '../mocks/store'
import styles from './FeedPage.module.css'

type Sort = 'recent' | 'liked'

export function FeedPage() {
  const store = useStore()
  const { currentUser, following, blocked } = store
  const [filter, setFilter] = useState<string>('all')
  const [sort, setSort] = useState<Sort>('recent')

  const myPassions = currentUser.passions
    .map((slug) => store.getPassion(slug)!)
    .filter((p) => p.kind === 'interet')
  const weekPassion = store.getPassion(passionOfTheWeek)

  // Suggestions figées à l'arrivée sur la page, pour que « Suivi » reste visible après un clic
  const [suggestions] = useState(() =>
    store.users
      .filter((u) => u.username !== currentUser.username && !following.has(u.username) && !blocked.has(u.username))
      .sort((a, b) => store.sharedPassions(b).length - store.sharedPassions(a).length)
      .slice(0, 3),
  )

  // Fil chronologique : comptes suivis + mes propres posts
  const visiblePosts = useMemo(() => {
    const feed = store.posts.filter(
      (p) => (following.has(p.author) || p.author === currentUser.username) && !blocked.has(p.author),
    )
    const filtered = filter === 'all' ? feed : feed.filter((p) => p.passion === filter)
    return [...filtered].sort((a, b) =>
      sort === 'liked' ? b.likes - a.likes : b.publishedAt.localeCompare(a.publishedAt),
    )
  }, [store.posts, following, blocked, currentUser.username, filter, sort])

  return (
    <>
      <PageHero
        overlap
        titleId="feed-title"
        eyebrow={formatToday()}
        title="Bonjour, voici ce qui se passe dans tes passions"
      >
        <div className={styles.chips} role="group" aria-label="Filtrer par passion">
          <button
            type="button"
            className={styles.chip}
            aria-pressed={filter === 'all'}
            onClick={() => setFilter('all')}
          >
            Tout
          </button>
          {myPassions.map((passion) => (
            <button
              key={passion.slug}
              type="button"
              className={styles.chip}
              aria-pressed={filter === passion.slug}
              onClick={() => setFilter(passion.slug)}
            >
              <span className={`${styles.dot} ${styles[passion.tone]}`} aria-hidden="true" />
              {passion.name}
              {newPostsByPassion[passion.slug] ? (
                <span className={styles.count}>
                  {newPostsByPassion[passion.slug]}
                  <span className="visually-hidden"> nouveaux posts</span>
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </PageHero>

      <div className={styles.content}>
        {suggestions.length > 0 && (
          <section aria-labelledby="suggestions-title">
            <h2 id="suggestions-title" className="visually-hidden">
              Personnes qui partagent tes passions
            </h2>
            <ul className={styles.suggestions}>
              {suggestions.map((user) => (
                <PersonCard key={user.username} user={user} />
              ))}
            </ul>
          </section>
        )}

        {weekPassion && (
          <aside className={styles.weekPassion} aria-label="Passion de la semaine">
            <p className={styles.weekLabel}>Passion de la semaine</p>
            <p className={styles.weekName}>{weekPassion.name}</p>
          </aside>
        )}

        <section aria-labelledby="feed-list-title">
          <div className={styles.feedHeader}>
            <h2 id="feed-list-title" className={styles.feedTitle}>
              Ton fil
            </h2>
            <div className={styles.sort} role="group" aria-label="Trier le fil">
              <button
                type="button"
                className={styles.sortButton}
                aria-pressed={sort === 'recent'}
                onClick={() => setSort('recent')}
              >
                Plus récents
              </button>
              <button
                type="button"
                className={styles.sortButton}
                aria-pressed={sort === 'liked'}
                onClick={() => setSort('liked')}
              >
                Plus aimés
              </button>
            </div>
          </div>

          {visiblePosts.length === 0 ? (
            filter === 'all' ? (
              <EmptyState title="Ton fil est vide pour l'instant">
                <p>Suis des personnes qui partagent tes passions pour voir leurs posts ici.</p>
                <Link to="/decouvrir" className={buttonClass('primary')}>
                  Découvrir des personnes
                </Link>
              </EmptyState>
            ) : (
              <EmptyState title="Aucun post pour cette passion pour l'instant" />
            )
          ) : (
            <div className={styles.posts}>
              {visiblePosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  )
}
