import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { EmptyState } from '../components/ui/EmptyState'
import { SearchIcon } from '../components/ui/icons'
import { PageHero } from '../components/ui/PageHero'
import { PersonCard } from '../features/people/PersonCard'
import { passions } from '../mocks/data'
import { useStore } from '../mocks/store'
import feedStyles from './FeedPage.module.css'
import styles from './DiscoverPage.module.css'

/** Minuscules sans accents, pour une recherche tolérante (« ceramique » trouve « Céramique »). */
const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

export function DiscoverPage() {
  const store = useStore()
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const passion = params.get('passion') ?? 'all'

  function update(changes: Record<string, string>) {
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(changes)) {
      if (!value || value === 'all') next.delete(key)
      else next.set(key, value)
    }
    setParams(next, { replace: true })
  }

  const results = useMemo(() => {
    const q = normalize(query.trim())
    return store.users
      .filter((u) => u.username !== store.currentUser.username && !store.blocked.has(u.username))
      .filter((u) => passion === 'all' || u.passions.includes(passion))
      .filter((u) => {
        if (!q) return true
        const haystack = [u.name, u.username, u.city, ...u.passions.map((s) => store.getPassion(s)?.name ?? '')]
        return haystack.some((text) => normalize(text).includes(q))
      })
      .map((u) => ({ user: u, shared: store.sharedPassions(u).length }))
      // Classement simple par nombre de passions en commun (cahier des charges : pas d'IA au MVP)
      .sort((a, b) => b.shared - a.shared || a.user.name.localeCompare(b.user.name))
  }, [store, query, passion])

  return (
    <>
      <PageHero overlap titleId="discover-title" eyebrow="Découvrir" title="Des personnes qui partagent tes passions">
        <form className={styles.search} role="search" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="discover-search" className="visually-hidden">
            Rechercher une personne, une passion ou une ville
          </label>
          <SearchIcon className={styles.searchIcon} />
          <input
            id="discover-search"
            type="search"
            className={styles.searchInput}
            placeholder="Rechercher une personne, une passion, une ville…"
            value={query}
            onChange={(e) => update({ q: e.target.value })}
          />
        </form>
        <div className={feedStyles.chips} role="group" aria-label="Filtrer par passion">
          <button
            type="button"
            className={feedStyles.chip}
            aria-pressed={passion === 'all'}
            onClick={() => update({ passion: 'all' })}
          >
            Toutes
          </button>
          {passions.map((p) => (
            <button
              key={p.slug}
              type="button"
              className={feedStyles.chip}
              aria-pressed={passion === p.slug}
              onClick={() => update({ passion: p.slug })}
            >
              <span className={`${feedStyles.dot} ${feedStyles[p.tone]}`} aria-hidden="true" />
              {p.name}
            </button>
          ))}
        </div>
      </PageHero>

      <div className="container overlap">
        <h2 className="visually-hidden">Résultats</h2>
        <p className={styles.count} aria-live="polite">
          {results.length} personne{results.length > 1 ? 's' : ''}
        </p>
        {results.length === 0 ? (
          <EmptyState title="Personne ne correspond à ta recherche">
            <p>Essaie un autre mot ou une autre passion.</p>
          </EmptyState>
        ) : (
          <ul className={styles.grid}>
            {results.map(({ user }) => (
              <PersonCard key={user.username} user={user} showSharedTags />
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
