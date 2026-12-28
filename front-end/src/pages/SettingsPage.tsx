import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Avatar } from '../components/ui/Avatar'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Dialog } from '../components/ui/Dialog'
import { Checkbox, TextArea, TextField } from '../components/ui/Field'
import { PageHero } from '../components/ui/PageHero'
import { PassionChip } from '../components/ui/PassionTag'
import { passionKinds, passions } from '../mocks/data'
import { useStore } from '../mocks/store'
import styles from './SettingsPage.module.css'

const BIO_MAX = 160
const sections = [
  { id: 'profil', label: 'Profil' },
  { id: 'compte', label: 'Compte' },
  { id: 'confidentialite', label: 'Confidentialité' },
  { id: 'bloques', label: 'Comptes bloqués' },
  { id: 'donnees', label: 'Mes données' },
]

/** Message de confirmation lu par les lecteurs d'écran. */
function Saved({ show, children = 'Modifications enregistrées.' }: { show: boolean; children?: string }) {
  return (
    <p className={styles.saved} role="status">
      {show ? `✓ ${children}` : ''}
    </p>
  )
}

function ProfileSection() {
  const store = useStore()
  const me = store.currentUser
  const [name, setName] = useState(me.name)
  const [city, setCity] = useState(me.city)
  const [bio, setBio] = useState(me.bio)
  const [selected, setSelected] = useState(() => new Set(me.passions))
  const [errors, setErrors] = useState<{ name?: string; passions?: string }>({})
  const [saved, setSaved] = useState(false)

  function toggle(slug: string) {
    setSaved(false)
    setSelected((current) => {
      const next = new Set(current)
      if (next.has(slug)) next.delete(slug)
      else next.add(slug)
      return next
    })
  }

  function submit(event: React.FormEvent) {
    event.preventDefault()
    const next: typeof errors = {}
    if (!name.trim()) next.name = 'Ton nom est obligatoire.'
    if (selected.size === 0) next.passions = 'Choisis au moins une passion : elles servent à te faire découvrir.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    // TODO API : PATCH /me/profile
    store.updateProfile({ name: name.trim(), city: city.trim(), bio: bio.trim(), passions: [...selected] })
    setSaved(true)
  }

  return (
    <Card as="section" id="profil" title="Profil" titleId="settings-profil" description="Ces informations sont publiques.">
      <form className={styles.form} onSubmit={submit} noValidate>
        <div className={styles.avatarRow}>
          <Avatar name={name || me.name} tone={me.avatarTone} size="lg" />
          <div className={styles.avatarActions}>
            <label className={styles.fileButton}>
              Changer la photo
              <input type="file" accept="image/jpeg,image/png,image/webp" className="visually-hidden" />
            </label>
            <p className={styles.hint}>JPEG, PNG ou WebP.</p>
          </div>
        </div>
        <div className={styles.row}>
          <TextField
            label="Nom affiché"
            value={name}
            onChange={(e) => (setName(e.target.value), setSaved(false))}
            error={errors.name}
            autoComplete="name"
          />
          <TextField
            label="Ville"
            value={city}
            onChange={(e) => (setCity(e.target.value), setSaved(false))}
            autoComplete="address-level2"
          />
        </div>
        <TextArea
          label="Bio"
          value={bio}
          onChange={(e) => (setBio(e.target.value), setSaved(false))}
          maxLength={BIO_MAX}
          hint={`${bio.length}/${BIO_MAX}`}
          rows={3}
        />

        <fieldset className={styles.fieldset} aria-describedby={errors.passions ? 'passions-error' : undefined}>
          <legend className={styles.legend}>Mes passions</legend>
          {passionKinds.map(({ kind, label }) => (
            <div key={kind} className={styles.kind}>
              <p className={styles.kindLabel}>{label}</p>
              <div className={styles.chips}>
                {passions
                  .filter((p) => p.kind === kind)
                  .map((p) => (
                    <PassionChip key={p.slug} passion={p} selected={selected.has(p.slug)} onClick={() => toggle(p.slug)} />
                  ))}
              </div>
            </div>
          ))}
          {errors.passions && (
            <p id="passions-error" className={styles.error}>
              {errors.passions}
            </p>
          )}
        </fieldset>

        <div className={styles.actions}>
          <Saved show={saved} />
          <Button type="submit">Enregistrer</Button>
        </div>
      </form>
    </Card>
  )
}

function AccountSection() {
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState<{ current?: string; next?: string; confirm?: string }>({})
  const [saved, setSaved] = useState(false)

  function submit(event: React.FormEvent) {
    event.preventDefault()
    const e: typeof errors = {}
    if (!current) e.current = 'Saisis ton mot de passe actuel.'
    if (next.length < 8) e.next = 'Au moins 8 caractères.'
    if (confirm !== next) e.confirm = 'Les deux mots de passe ne correspondent pas.'
    setErrors(e)
    if (Object.keys(e).length > 0) return
    // TODO API : PUT /me/password
    setCurrent('')
    setNext('')
    setConfirm('')
    setSaved(true)
  }

  return (
    <Card as="section" id="compte" title="Compte" titleId="settings-compte">
      <TextField label="Adresse e-mail" type="email" value="alex.fontaine@example.com" readOnly hint="Vérifiée ✓" />
      <form className={styles.form} onSubmit={submit} noValidate>
        <h3 className={styles.subTitle}>Changer de mot de passe</h3>
        <TextField
          label="Mot de passe actuel"
          type="password"
          autoComplete="current-password"
          value={current}
          onChange={(e) => setCurrent(e.target.value)}
          error={errors.current}
        />
        <div className={styles.row}>
          <TextField
            label="Nouveau mot de passe"
            type="password"
            autoComplete="new-password"
            value={next}
            onChange={(e) => setNext(e.target.value)}
            hint="8 caractères minimum."
            error={errors.next}
          />
          <TextField
            label="Confirmation"
            type="password"
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            error={errors.confirm}
          />
        </div>
        <div className={styles.actions}>
          <Saved show={saved}>Mot de passe modifié.</Saved>
          <Button type="submit">Changer le mot de passe</Button>
        </div>
      </form>
    </Card>
  )
}

function PrivacySection() {
  const [marketing, setMarketing] = useState(false)
  return (
    <Card as="section" id="confidentialite" title="Confidentialité" titleId="settings-confidentialite">
      <div className={styles.notice}>
        <p>
          <strong>Ton profil est public.</strong> Tout le monde peut voir ton profil, tes passions et tes posts, et te
          suivre directement.
        </p>
      </div>
      <Checkbox
        label="Recevoir des nouvelles de Walyzon par e-mail (nouveautés, conseils)"
        hint="Facultatif. Tu peux changer d'avis à tout moment."
        checked={marketing}
        onChange={(e) => setMarketing(e.target.checked)}
      />
      <p className={styles.links}>
        <Link to="/confidentialite">Politique de confidentialité</Link> · <Link to="/cgu">Conditions d'utilisation</Link>
      </p>
    </Card>
  )
}

function BlockedSection() {
  const store = useStore()
  const blocked = [...store.blocked].map((u) => store.getUser(u)!).filter(Boolean)
  return (
    <Card
      as="section"
      id="bloques"
      title="Comptes bloqués"
      titleId="settings-bloques"
      description="Ces personnes ne peuvent ni voir ton profil ni interagir avec toi."
    >
      {blocked.length === 0 ? (
        <p className={styles.hint}>Tu n'as bloqué personne.</p>
      ) : (
        <ul className={styles.blockedList}>
          {blocked.map((u) => (
            <li key={u.username} className={styles.blockedItem}>
              <Avatar name={u.name} tone={u.avatarTone} size="sm" />
              <span className={styles.blockedName}>{u.name}</span>
              <Button variant="ghost" onClick={() => store.unblock(u.username)}>
                Débloquer
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

function DataSection() {
  const store = useStore()
  const navigate = useNavigate()
  const [deleting, setDeleting] = useState(false)
  const [confirmText, setConfirmText] = useState('')

  function exportData() {
    // TODO API : GET /me/export (le back génère l'archive complète)
    const me = store.currentUser
    const data = {
      profil: me,
      posts: store.posts.filter((p) => p.author === me.username),
      commentaires: store.comments.filter((c) => c.author === me.username),
      abonnements: [...store.following],
      comptesBloques: [...store.blocked],
      exporteLe: new Date().toISOString(),
    }
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'mes-donnees-walyzon.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Card as="section" id="donnees" title="Mes données" titleId="settings-donnees">
      <div className={styles.dataRow}>
        <div>
          <h3 className={styles.subTitle}>Télécharger mes données</h3>
          <p className={styles.hint}>Profil, posts, commentaires et abonnements, au format JSON.</p>
        </div>
        <Button variant="ghost" onClick={exportData}>
          Télécharger
        </Button>
      </div>
      <div className={styles.dangerZone}>
        <div>
          <h3 className={styles.subTitle}>Supprimer mon compte</h3>
          <p className={styles.hint}>Ton profil, tes posts, tes photos et tes commentaires seront définitivement effacés.</p>
        </div>
        <Button variant="danger" onClick={() => setDeleting(true)}>
          Supprimer mon compte
        </Button>
      </div>

      <Dialog
        open={deleting}
        onClose={() => (setDeleting(false), setConfirmText(''))}
        title="Supprimer définitivement ton compte ?"
        actions={
          <>
            <Button variant="ghost" onClick={() => (setDeleting(false), setConfirmText(''))}>
              Annuler
            </Button>
            <Button
              variant="danger"
              disabled={confirmText !== 'SUPPRIMER'}
              onClick={() => {
                // TODO API : DELETE /me
                navigate('/connexion', { replace: true })
              }}
            >
              Supprimer mon compte
            </Button>
          </>
        }
      >
        <p>Cette action est irréversible. Pense à télécharger tes données avant.</p>
        <TextField
          label="Pour confirmer, écris SUPPRIMER"
          value={confirmText}
          onChange={(e) => setConfirmText(e.target.value)}
          autoComplete="off"
        />
      </Dialog>
    </Card>
  )
}

export function SettingsPage() {
  return (
    <>
      <PageHero overlap titleId="settings-title" eyebrow="Paramètres" title="Ton compte et tes préférences" />
      <div className={`container overlap ${styles.layout}`}>
        <nav className={styles.nav} aria-label="Sections des paramètres">
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.label}</a>
              </li>
            ))}
            <li>
              <Link to="/connexion" className={styles.logout}>
                Se déconnecter
              </Link>
            </li>
          </ul>
        </nav>
        <div className="stack">
          <ProfileSection />
          <AccountSection />
          <PrivacySection />
          <BlockedSection />
          <DataSection />
        </div>
      </div>
    </>
  )
}
