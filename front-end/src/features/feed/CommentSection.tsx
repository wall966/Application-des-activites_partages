import { useEffect, useRef, useState } from 'react'
import { Avatar } from '../../components/ui/Avatar'
import { Button } from '../../components/ui/Button'
import { TextArea } from '../../components/ui/Field'
import { useStore } from '../../mocks/store'
import { CommentItem } from './CommentItem'
import styles from './CommentSection.module.css'
import { COMMENT_MAX_LENGTH } from './constants'

type Props = {
  postId: number
  id: string
  /** Incrémenté à chaque clic sur « Répondre » : place le curseur dans le champ. */
  focusRequest?: number
}

/** Commentaires affichés directement sous le post, sans changer de page. */
export function CommentSection({ postId, id, focusRequest = 0 }: Props) {
  const store = useStore()
  const [draft, setDraft] = useState('')
  const fieldRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (focusRequest > 0) fieldRef.current?.focus()
  }, [focusRequest])

  const comments = store.comments
    .filter((c) => c.postId === postId && !store.blocked.has(c.author))
    .sort((a, b) => a.publishedAt.localeCompare(b.publishedAt))

  function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!draft.trim()) return
    store.addComment(postId, draft.trim())
    setDraft('')
  }

  return (
    <section id={id} className={styles.section} aria-label="Commentaires">
      {comments.length === 0 ? (
        <p className={styles.none}>Aucun commentaire pour l'instant. Lance la conversation !</p>
      ) : (
        <ul className={styles.list}>
          {comments.map((c) => (
            <CommentItem key={c.id} comment={c} />
          ))}
        </ul>
      )}

      <form className={styles.form} onSubmit={submit}>
        <Avatar name={store.currentUser.name} tone={store.currentUser.avatarTone} size="sm" />
        <TextArea
          ref={fieldRef}
          className={styles.field}
          label={<span className="visually-hidden">Ton commentaire</span>}
          placeholder="Écris un commentaire…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={COMMENT_MAX_LENGTH}
          rows={2}
        />
        <Button type="submit" disabled={!draft.trim()}>
          Envoyer
        </Button>
      </form>
    </section>
  )
}
