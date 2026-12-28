import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Button } from '../components/ui/Button'
import styles from '../features/auth/AuthForm.module.css'

export function VerifyEmailPage() {
  const email = (useLocation().state as { email?: string } | null)?.email
  const [resent, setResent] = useState(false)

  return (
    <div className={styles.success}>
      <span className={styles.icon} aria-hidden="true">
        ✉
      </span>
      <h1 className={styles.title}>Vérifie ta boîte mail</h1>
      <p>
        Nous avons envoyé un lien de confirmation {email ? <>à <strong>{email}</strong></> : 'à ton adresse e-mail'}.
        Clique dessus pour activer ton compte.
      </p>
      <p className={styles.muted}>Pense à regarder dans les courriers indésirables.</p>
      <Button
        variant="ghost"
        disabled={resent}
        onClick={() => {
          // TODO API : POST /email/verification-notification
          setResent(true)
        }}
      >
        {resent ? 'E-mail renvoyé' : "Renvoyer l'e-mail"}
      </Button>
      <p role="status" className={styles.muted}>
        {resent ? 'Un nouveau lien vient de partir.' : ''}
      </p>
      <p className={styles.switch}>
        <Link to="/connexion">Retour à la connexion</Link>
      </p>
    </div>
  )
}
