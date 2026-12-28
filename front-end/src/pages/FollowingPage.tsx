import { Link, useSearchParams } from 'react-router'
import { buttonClass } from '../components/ui/buttonClass'
import { Card } from '../components/ui/Card'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHero } from '../components/ui/PageHero'
import { PersonRow } from '../features/people/PersonRow'
import { useStore } from '../mocks/store'
import styles from './FollowingPage.module.css'

type Tab = 'abonnements' | 'abonnes'

export function FollowingPage() {
  const store = useStore()
  const [params, setParams] = useSearchParams()
  const tab: Tab = params.get('onglet') === 'abonnes' ? 'abonnes' : 'abonnements'

  const followingUsers = [...store.following].map((u) => store.getUser(u)!).filter(Boolean)
  const followerUsers = store.followers
    .filter((u) => !store.blocked.has(u))
    .map((u) => store.getUser(u)!)
    .filter(Boolean)
  const list = tab === 'abonnements' ? followingUsers : followerUsers

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: 'abonnements', label: 'Abonnements', count: followingUsers.length },
    { id: 'abonnes', label: 'Abonnés', count: followerUsers.length },
  ]

  return (
    <>
      <PageHero overlap titleId="following-title" eyebrow="Ta communauté" title="Les personnes de ton réseau">
        {/* Onglets en boutons « pressés » : plus simple et accessible qu'un vrai composant tabs */}
        <div className={styles.tabs} role="group" aria-label="Afficher">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              className={styles.tab}
              aria-pressed={tab === t.id}
              onClick={() => setParams(t.id === 'abonnements' ? {} : { onglet: t.id }, { replace: true })}
            >
              {t.label} <span className={styles.count}>{t.count}</span>
            </button>
          ))}
        </div>
      </PageHero>

      <div className="container container-narrow overlap">
        <Card as="section" aria-label={tab === 'abonnements' ? 'Abonnements' : 'Abonnés'}>
          {list.length === 0 ? (
            <EmptyState title={tab === 'abonnements' ? 'Tu ne suis personne pour l’instant' : 'Pas encore d’abonnés'}>
              {tab === 'abonnements' && (
                <Link to="/decouvrir" className={buttonClass('primary')}>
                  Découvrir des personnes
                </Link>
              )}
            </EmptyState>
          ) : (
            <ul className={styles.list}>
              {list.map((user) => (
                <PersonRow key={user.username} user={user} />
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  )
}
