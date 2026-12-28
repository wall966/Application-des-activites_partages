import { useState } from 'react'
import { Link } from 'react-router'
import { Button } from '../components/ui/Button'
import { TextField } from '../components/ui/Field'
import styles from '../features/auth/AuthForm.module.css'

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Saisis une adresse e-mail valide.')
      return
    }
    // TODO API : POST /forgot-password
    setSent(true)
  }

  if (sent) {
    return (
      <div className={styles.success}>
        <span className={styles.icon} aria-hidden="true">
          ✉
        </span>
        <h1 className={styles.title}>Regarde tes e-mails</h1>
        {/* Message identique que le compte existe ou non : on ne révèle pas qui est inscrit */}
        <p>
          Si un compte existe pour <strong>{email}</strong>, tu vas recevoir un lien pour choisir un nouveau mot de
          passe. Il est valable 60 minutes.
        </p>
        <p className={styles.switch}>
          <Link to="/connexion">Retour à la connexion</Link>
        </p>
      </div>
    )
  }

  return (
    <>
      <h1 className={styles.title}>Mot de passe oublié</h1>
      <p className={styles.intro}>Indique ton adresse e-mail, on t'envoie un lien pour le réinitialiser.</p>
      <form className={styles.form} onSubmit={submit} noValidate>
        <TextField
          label="Adresse e-mail"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setError('')
          }}
          error={error}
        />
        <Button type="submit" block>
          Envoyer le lien
        </Button>
      </form>
      <p className={styles.switch}>
        <Link to="/connexion">Retour à la connexion</Link>
      </p>
    </>
  )
}
