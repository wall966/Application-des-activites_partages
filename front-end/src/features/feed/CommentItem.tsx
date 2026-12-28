import { useState } from 'react'
import { Link } from 'react-router'
import { Avatar } from '../../components/ui/Avatar'
import { Button } from '../../components/ui/Button'
import { TextArea } from '../../components/ui/Field'
import { Menu, type MenuItem } from '../../components/ui/Menu'
import type { Comment } from '../../mocks/data'
import { useStore } from '../../mocks/store'
import { ReportDialog } from '../moderation/ReportDialog'
import { COMMENT_MAX_LENGTH } from './constants'
import styles from './CommentItem.module.css'
import { formatRelative } from './format'

/** « de Karim », « d’Alex » */
const ofName = (name: string) => (/^[aeiouyhàâäéèêëîïôöûü]/i.test(name) ? `d’${name}` : `de ${name}`)

export function CommentItem({ comment }: { comment: Comment }) {
  const store = useStore()
  const author = store.getUser(comment.author)
  const isMine = comment.author === store.currentUser.username
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(comment.body)
  const [reporting, setReporting] = useState(false)

  if (!author) return null

  const items: MenuItem[] = isMine
    ? [
        {
          label: 'Modifier',
          onSelect: () => {
            setDraft(comment.body)
            setEditing(true)
          },
        },
        { label: 'Supprimer', onSelect: () => store.deleteComment(comment.id), danger: true },
      ]
    : [{ label: 'Signaler le commentaire', onSelect: () => setReporting(true) }]

  return (
    <li className={styles.item}>
      <Avatar name={author.name} tone={author.avatarTone} size="sm" />
      <div className={styles.bubble}>
        <div className={styles.header}>
          <p className={styles.meta}>
            <Link to={`/profil/${author.username}`} className={styles.author}>
              {author.name}
            </Link>
            <span className={styles.time}>
              {' · '}
              <time dateTime={comment.publishedAt}>{formatRelative(comment.publishedAt)}</time>
              {comment.editedAt && ' · modifié'}
            </span>
          </p>
          <Menu label={`Options du commentaire ${ofName(author.name)}`} items={items} />
        </div>
        {editing ? (
          <form
            className={styles.edit}
            onSubmit={(e) => {
              e.preventDefault()
              if (!draft.trim()) return
              store.updateComment(comment.id, draft.trim())
              setEditing(false)
            }}
          >
            <TextArea
              label="Modifier le commentaire"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={COMMENT_MAX_LENGTH}
              rows={2}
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
          <p className={styles.body}>{comment.body}</p>
        )}
      </div>
      {!isMine && <ReportDialog open={reporting} onClose={() => setReporting(false)} target="ce commentaire" />}
    </li>
  )
}
