import { useState } from 'react'
import { Link } from 'react-router'
import { Avatar } from '../../components/ui/Avatar'
import { Button } from '../../components/ui/Button'
import { Dialog } from '../../components/ui/Dialog'
import { TextArea } from '../../components/ui/Field'
import { Menu, type MenuItem } from '../../components/ui/Menu'
import { PassionTag } from '../../components/ui/PassionTag'
import type { Post } from '../../mocks/data'
import { useStore } from '../../mocks/store'
import { BlockDialog } from '../moderation/BlockDialog'
import { CommentSection } from './CommentSection'
import { ReportDialog } from '../moderation/ReportDialog'
import { POST_MAX_LENGTH } from './constants'
import { formatRelative } from './format'
import styles from './PostCard.module.css'

type Props = {
  post: Post
  /** Commentaires ouverts d'emblée (page du post, ouverte depuis une notification). */
  defaultCommentsOpen?: boolean
  /** Appelé après la suppression (ex. pour quitter la page du post). */
  onDeleted?: () => void
}

export function PostCard({ post, defaultCommentsOpen = false, onDeleted }: Props) {
  const store = useStore()
  const author = store.getUser(post.author)
  const passion = store.getPassion(post.passion)
  const commentCount = store.comments.filter((c) => c.postId === post.id).length
  const isMine = post.author === store.currentUser.username
  const tone = passion?.tone ?? 'sky'

  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(post.body)
  const [dialog, setDialog] = useState<'delete' | 'report' | 'block' | null>(null)
  const [commentsOpen, setCommentsOpen] = useState(defaultCommentsOpen)
  const [focusRequest, setFocusRequest] = useState(0)
  const commentsId = `post-${post.id}-comments`

  if (!author) return null

  const menuItems: MenuItem[] = isMine
    ? [
        {
          label: 'Modifier',
          onSelect: () => {
            setDraft(post.body)
            setEditing(true)
          },
        },
        { label: 'Supprimer', onSelect: () => setDialog('delete'), danger: true },
      ]
    : [
        { label: 'Signaler le post', onSelect: () => setDialog('report') },
        { label: `Bloquer ${author.name}`, onSelect: () => setDialog('block'), danger: true },
      ]

  function saveEdit(event: React.FormEvent) {
    event.preventDefault()
    if (!draft.trim()) return
    store.updatePost(post.id, draft.trim())
    setEditing(false)
  }

  return (
    <article className={styles.card} aria-labelledby={`post-${post.id}-author`}>
      <header className={styles.header}>
        <Avatar name={author.name} tone={author.avatarTone} size="sm" />
        <p className={styles.meta}>
          <Link id={`post-${post.id}-author`} to={`/profil/${author.username}`} className={styles.author}>
            {author.name}
          </Link>
          <span className={styles.time}>
            {' · '}
            <time dateTime={post.publishedAt}>{formatRelative(post.publishedAt)}</time>
            {post.editedAt && ' · modifié'}
          </span>
        </p>
        {passion && <PassionTag passion={passion} />}
        <Menu label="Options du post" items={menuItems} />
      </header>

      {editing ? (
        <form className={styles.editForm} onSubmit={saveEdit}>
          <TextArea
            label="Modifier le post"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={POST_MAX_LENGTH}
            hint={`${draft.length}/${POST_MAX_LENGTH}`}
            autoFocus
          />
          <div className={styles.editActions}>
            <Button variant="ghost" onClick={() => setEditing(false)}>
              Annuler
            </Button>
            <Button type="submit" disabled={!draft.trim()}>
              Enregistrer
            </Button>
          </div>
        </form>
      ) : (
        <p className={styles.body}>{post.body}</p>
      )}

      {post.hasPhoto && (
        // Emplacement de la photo tant que l'API (et R2) ne fournit pas d'image
        <div className={`${styles.photo} ${styles[tone]}`}>Photo du post</div>
      )}

      <footer className={styles.actions}>
        <button
          type="button"
          className={styles.like}
          aria-pressed={post.likedByMe}
          aria-label={`J'aime, ${post.likes}`}
          onClick={() => store.toggleLike(post.id)}
        >
          <span aria-hidden="true">{post.likedByMe ? '♥' : '♡'}</span> {post.likes}
        </button>
        <button
          type="button"
          className={styles.comments}
          aria-expanded={commentsOpen}
          aria-controls={commentsId}
          onClick={() => setCommentsOpen((open) => !open)}
        >
          <span aria-hidden="true">💬</span> {commentCount} commentaire{commentCount > 1 ? 's' : ''}
        </button>
        <button
          type="button"
          className={styles.reply}
          onClick={() => {
            setCommentsOpen(true)
            setFocusRequest((n) => n + 1)
          }}
        >
          Répondre
        </button>
      </footer>

      {commentsOpen && <CommentSection postId={post.id} id={commentsId} focusRequest={focusRequest} />}

      <Dialog
        open={dialog === 'delete'}
        onClose={() => setDialog(null)}
        title="Supprimer ce post ?"
        actions={
          <>
            <Button variant="ghost" onClick={() => setDialog(null)}>
              Annuler
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setDialog(null)
                store.deletePost(post.id)
                onDeleted?.()
              }}
            >
              Supprimer
            </Button>
          </>
        }
      >
        <p>Le post, sa photo et ses commentaires seront définitivement supprimés.</p>
      </Dialog>
      <ReportDialog open={dialog === 'report'} onClose={() => setDialog(null)} target="ce post" />
      <BlockDialog
        open={dialog === 'block'}
        onClose={() => setDialog(null)}
        onConfirm={() => store.block(author.username)}
        name={author.name}
      />
    </article>
  )
}
