import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { buttonClass } from '../components/ui/buttonClass'
import { Button } from '../components/ui/Button'
import { TextField } from '../components/ui/Field'
import styles from '../features/auth/AuthForm.module.css'

/** Page ouverte depuis le lien reçu par e-mail : /reinitialiser-mot-de-passe?token=…&email=… */
export function ResetPasswordPage() {
  const [params] = useSearchParams()
  const token = params.get('token')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({})
  const [done, setDone] = useState(false)

  if (!token) {
    return (
      <div className={styles.success}>
        <h1 className={styles.title}>Lien invalide ou expiré</h1>
        <p>Ce lien de réinitialisation ne fonctionne plus. Demande-en un nouveau.</p>
        <Link to="/mot-de-passe-oublie" className={buttonClass('primary', { block: true })}>
          Demander un nouveau lien
        </Link>
      </div>
    )
  }

  if (done) {
    return (
      <div className={styles.success}>
        <span className={styles.icon} aria-hidden="true">
          ✓
        </span>
        <h1 className={styles.title}>Mot de passe modifié</h1>
        <p>Tu peux maintenant te connecter avec ton nouveau mot de passe.</p>
        <Link to="/connexion" className={buttonClass('primary', { block: true })}>
          Se connecter
        </Link>
      </div>
    )
  }

  function submit(event: React.FormEvent) {
    event.preventDefault()
    const next: typeof errors = {}
    if (password.length < 8) next.password = 'Au moins 8 caractères.'
    if (confirm !== password) next.confirm = 'Les deux mots de passe ne correspondent pas.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    // TODO API : POST /reset-password avec token + email
    setDone(true)
  }

  return (
    <>
      <h1 className={styles.title}>Nouveau mot de passe</h1>
      <p className={styles.intro}>Choisis un mot de passe que tu n'utilises pas ailleurs.</p>
      <form className={styles.form} onSubmit={submit} noValidate>
        <TextField
          label="Nouveau mot de passe"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          hint="8 caractères minimum."
          error={errors.password}
        />
        <TextField
          label="Confirmation"
          type="password"
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={errors.confirm}
        />
        <Button type="submit" block>
          Enregistrer
        </Button>
      </form>
    </>
  )
}
