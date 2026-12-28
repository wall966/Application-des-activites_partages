import { Link, useNavigate, useParams } from 'react-router'
import { buttonClass } from '../components/ui/buttonClass'
import { EmptyState } from '../components/ui/EmptyState'
import { PostCard } from '../features/feed/PostCard'
import { useStore } from '../mocks/store'
import styles from './PostPage.module.css'

/** Lien direct vers un post (ex. depuis une notification) : commentaires déjà ouverts. */
export function PostPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const store = useStore()

  const post = store.posts.find((p) => String(p.id) === id)

  if (!post || store.blocked.has(post.author)) {
    return (
      <div className="container container-narrow">
        <EmptyState title="Ce post n'est plus disponible">
          <p>Il a peut-être été supprimé par son auteur.</p>
          <Link to="/" className={buttonClass('primary')}>
            Retour à l'accueil
          </Link>
        </EmptyState>
      </div>
    )
  }

  return (
    <div className="container container-narrow stack">
      <button
        type="button"
        className={styles.back}
        onClick={() => {
          // arrivée directe sur la page (lien partagé) : pas d'historique, on va à l'accueil
          if ((window.history.state?.idx ?? 0) > 0) navigate(-1)
          else navigate('/')
        }}
      >
        ← Retour
      </button>
      <h1 className="visually-hidden">Post de {store.getUser(post.author)?.name}</h1>

      <PostCard post={post} defaultCommentsOpen onDeleted={() => navigate('/', { replace: true })} />
    </div>
  )
}
