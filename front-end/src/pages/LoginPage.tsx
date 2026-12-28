import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Button } from '../components/ui/Button'
import { TextField } from '../components/ui/Field'
import styles from '../features/auth/AuthForm.module.css'

export function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  function submit(event: React.FormEvent) {
    event.preventDefault()
    const next: typeof errors = {}
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Saisis une adresse e-mail valide.'
    if (!password) next.password = 'Saisis ton mot de passe.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    // TODO API : POST /login (Sanctum). En cas d'échec, afficher un message général,
    // sans dire si c'est l'e-mail ou le mot de passe qui est faux.
    navigate('/')
  }

  return (
    <>
      <h1 className={styles.title}>Connexion</h1>
      <p className={styles.intro}>Bon retour parmi nous !</p>
      <form className={styles.form} onSubmit={submit} noValidate>
        <TextField
          label="Adresse e-mail"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <TextField
          label="Mot de passe"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        <Link to="/mot-de-passe-oublie" className={styles.inlineLink}>
          Mot de passe oublié ?
        </Link>
        <Button type="submit" block>
          Se connecter
        </Button>
      </form>
      <p className={styles.switch}>
        Pas encore de compte ? <Link to="/inscription">Créer un compte</Link>
      </p>
    </>
  )
}
