import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Button } from '../components/ui/Button'
import { Checkbox, TextField } from '../components/ui/Field'
import { ageOn, MIN_AGE } from '../features/auth/age'
import styles from '../features/auth/AuthForm.module.css'

type Errors = Partial<Record<'name' | 'email' | 'birthDate' | 'password' | 'terms', string>>

export function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', birthDate: '', password: '', terms: false, marketing: false })
  const [errors, setErrors] = useState<Errors>({})

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [key]: value }))

  function submit(event: React.FormEvent) {
    event.preventDefault()
    const next: Errors = {}
    if (!form.name.trim()) next.name = 'Indique ton nom ou un pseudo.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Saisis une adresse e-mail valide.'
    const age = ageOn(form.birthDate)
    if (Number.isNaN(age)) next.birthDate = 'Indique ta date de naissance.'
    else if (age < MIN_AGE) next.birthDate = `Il faut avoir au moins ${MIN_AGE} ans pour s'inscrire.`
    if (form.password.length < 8) next.password = 'Au moins 8 caractères.'
    if (!form.terms) next.terms = "Tu dois accepter les conditions d'utilisation pour créer un compte."
    setErrors(next)
    if (Object.keys(next).length > 0) return
    // TODO API : POST /register (avec la version des CGU acceptée et le consentement marketing séparé)
    navigate('/verifier-email', { state: { email: form.email } })
  }

  return (
    <>
      <h1 className={styles.title}>Créer un compte</h1>
      <p className={styles.intro}>Quelques infos et tu pourras retrouver les personnes qui partagent tes passions.</p>
      <form className={styles.form} onSubmit={submit} noValidate>
        <TextField
          label="Nom ou pseudo"
          autoComplete="name"
          value={form.name}
          onChange={(e) => set('name', e.target.value)}
          error={errors.name}
        />
        <TextField
          label="Adresse e-mail"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(e) => set('email', e.target.value)}
          error={errors.email}
        />
        <TextField
          label="Date de naissance"
          type="date"
          autoComplete="bday"
          value={form.birthDate}
          onChange={(e) => set('birthDate', e.target.value)}
          hint={`Le service est réservé aux personnes de ${MIN_AGE} ans et plus.`}
          error={errors.birthDate}
        />
        <TextField
          label="Mot de passe"
          type="password"
          autoComplete="new-password"
          value={form.password}
          onChange={(e) => set('password', e.target.value)}
          hint="8 caractères minimum."
          error={errors.password}
        />
        <Checkbox
          label={
            <>
              J'accepte les{' '}
              <Link to="/cgu" target="_blank">
                conditions d'utilisation
              </Link>{' '}
              et j'ai lu la{' '}
              <Link to="/confidentialite" target="_blank">
                politique de confidentialité
              </Link>
              .
            </>
          }
          checked={form.terms}
          onChange={(e) => set('terms', e.target.checked)}
          error={errors.terms}
        />
        <Checkbox
          label="Je veux recevoir des nouvelles de Walyzon par e-mail (facultatif)"
          checked={form.marketing}
          onChange={(e) => set('marketing', e.target.checked)}
        />
        <Button type="submit" block>
          Créer mon compte
        </Button>
      </form>
      <p className={styles.switch}>
        Déjà un compte ? <Link to="/connexion">Se connecter</Link>
      </p>
    </>
  )
}
