import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Avatar } from '../components/ui/Avatar'
import { Button } from '../components/ui/Button'
import { buttonClass } from '../components/ui/buttonClass'
import { Card } from '../components/ui/Card'
import { TextArea } from '../components/ui/Field'
import { PageHero } from '../components/ui/PageHero'
import { PassionChip } from '../components/ui/PassionTag'
import { PHOTO_MAX_BYTES, PHOTO_TYPES, POST_MAX_LENGTH } from '../features/feed/constants'
import { useStore } from '../mocks/store'
import styles from './ComposePage.module.css'

type Errors = { body?: string; passion?: string; photo?: string }

export function ComposePage() {
  const store = useStore()
  const navigate = useNavigate()
  const fileInput = useRef<HTMLInputElement>(null)

  const [body, setBody] = useState('')
  const [passion, setPassion] = useState('')
  const [photo, setPhoto] = useState<{ file: File; url: string } | null>(null)
  const [errors, setErrors] = useState<Errors>({})

  const myPassions = store.currentUser.passions.map((slug) => store.getPassion(slug)!)

  // Libère l'aperçu quand il n'est plus affiché
  useEffect(
    () => () => {
      if (photo) URL.revokeObjectURL(photo.url)
    },
    [photo],
  )

  function choosePhoto(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = '' // permet de re-choisir le même fichier
    if (!file) return
    if (!PHOTO_TYPES.includes(file.type)) {
      setErrors((e) => ({ ...e, photo: 'Formats acceptés : JPEG, PNG ou WebP.' }))
      return
    }
    if (file.size > PHOTO_MAX_BYTES) {
      setErrors((e) => ({ ...e, photo: 'La photo dépasse 10 Mo.' }))
      return
    }
    setErrors((e) => ({ ...e, photo: undefined }))
    setPhoto({ file, url: URL.createObjectURL(file) })
  }

  function submit(event: React.FormEvent) {
    event.preventDefault()
    const next: Errors = {}
    if (!body.trim()) next.body = 'Écris quelques mots avant de publier.'
    if (!passion) next.passion = 'Choisis la passion liée à ton post.'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    // TODO API : POST /posts (multipart si photo)
    store.addPost({
      body: body.trim(),
      passion,
      hasPhoto: Boolean(photo),
      // l'URL d'aperçu est gardée pour l'afficher dans le fil (en vrai : URL renvoyée par l'API)
      photoUrl: photo ? URL.createObjectURL(photo.file) : undefined,
    })
    navigate('/')
  }

  return (
    <>
      <PageHero overlap titleId="compose-title" eyebrow="Publier" title="Partage un moment de tes passions" />

      <div className="container container-narrow overlap">
        <Card as="section" aria-labelledby="compose-title">
          <form className={styles.form} onSubmit={submit} noValidate>
            <div className={styles.author}>
              <Avatar name={store.currentUser.name} tone={store.currentUser.avatarTone} />
              <p className={styles.authorName}>{store.currentUser.name}</p>
            </div>

            <TextArea
              label="Ton message"
              placeholder="Qu'as-tu envie de partager ?"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              maxLength={POST_MAX_LENGTH}
              hint={`${body.length}/${POST_MAX_LENGTH} caractères`}
              error={errors.body}
              rows={5}
            />

            <fieldset className={styles.fieldset} aria-describedby={errors.passion ? 'passion-error' : undefined}>
              <legend className={styles.legend}>Passion</legend>
              <div className={styles.chips}>
                {myPassions.map((p) => (
                  <PassionChip
                    key={p.slug}
                    passion={p}
                    selected={passion === p.slug}
                    onClick={() => {
                      setPassion(p.slug)
                      setErrors((e) => ({ ...e, passion: undefined }))
                    }}
                  />
                ))}
              </div>
              {errors.passion && (
                <p id="passion-error" className={styles.error}>
                  {errors.passion}
                </p>
              )}
            </fieldset>

            <div className={styles.photoField}>
              <p className={styles.legend} id="photo-label">
                Photo <span className={styles.optional}>(facultatif, 1 maximum, 10 Mo, JPEG/PNG/WebP)</span>
              </p>
              {photo ? (
                <div className={styles.preview}>
                  <img src={photo.url} alt="Aperçu de la photo choisie" />
                  <Button variant="ghost" onClick={() => setPhoto(null)}>
                    Retirer la photo
                  </Button>
                </div>
              ) : (
                <button
                  type="button"
                  className={styles.dropzone}
                  aria-describedby={errors.photo ? 'photo-error photo-label' : 'photo-label'}
                  onClick={() => fileInput.current?.click()}
                >
                  <span className={styles.plus} aria-hidden="true">
                    +
                  </span>
                  Ajouter une photo
                </button>
              )}
              <input
                ref={fileInput}
                type="file"
                accept={PHOTO_TYPES.join(',')}
                className="visually-hidden"
                tabIndex={-1}
                aria-hidden="true"
                onChange={choosePhoto}
              />
              {errors.photo && (
                <p id="photo-error" className={styles.error}>
                  {errors.photo}
                </p>
              )}
            </div>

            <div className={styles.actions}>
              <Link to="/" className={buttonClass('ghost')}>
                Annuler
              </Link>
              <Button type="submit">Publier</Button>
            </div>
          </form>
        </Card>
      </div>
    </>
  )
}
