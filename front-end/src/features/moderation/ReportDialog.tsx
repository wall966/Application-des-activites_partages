import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Dialog } from '../../components/ui/Dialog'
import { TextArea } from '../../components/ui/Field'
import styles from './ReportDialog.module.css'

const reasons = [
  { value: 'harcelement', label: 'Harcèlement ou intimidation' },
  { value: 'haine', label: 'Propos haineux' },
  { value: 'spam', label: 'Spam ou arnaque' },
  { value: 'inapproprie', label: 'Contenu inapproprié ou choquant' },
  { value: 'usurpation', label: "Usurpation d'identité" },
  { value: 'autre', label: 'Autre' },
]

type Props = {
  open: boolean
  onClose: () => void
  /** Ce qui est signalé, ex. « ce post », « le profil de Karim ». */
  target: string
}

export function ReportDialog({ open, onClose, target }: Props) {
  const [reason, setReason] = useState('')
  const [details, setDetails] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  function close() {
    setReason('')
    setDetails('')
    setError('')
    setSent(false)
    onClose()
  }

  function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!reason) {
      setError('Choisis une raison.')
      return
    }
    // TODO API : POST /reports
    setSent(true)
  }

  if (sent) {
    return (
      <Dialog open={open} onClose={close} title="Merci pour ton signalement" actions={<Button onClick={close}>Fermer</Button>}>
        <p>Notre équipe de modération va l'examiner. La personne signalée ne saura pas que ça vient de toi.</p>
      </Dialog>
    )
  }

  return (
    <Dialog
      open={open}
      onClose={close}
      title={`Signaler ${target}`}
      actions={
        <>
          <Button variant="ghost" onClick={close}>
            Annuler
          </Button>
          <Button type="submit" form="report-form">
            Envoyer le signalement
          </Button>
        </>
      }
    >
      <form id="report-form" className={styles.form} onSubmit={submit} noValidate>
        <fieldset className={styles.fieldset} aria-describedby={error ? 'report-error' : undefined}>
          <legend className={styles.legend}>Pourquoi signales-tu ce contenu ?</legend>
          {reasons.map((r) => (
            <label key={r.value} className={styles.option}>
              <input
                type="radio"
                name="reason"
                value={r.value}
                checked={reason === r.value}
                onChange={() => {
                  setReason(r.value)
                  setError('')
                }}
              />
              {r.label}
            </label>
          ))}
          {error && (
            <p id="report-error" className={styles.error}>
              {error}
            </p>
          )}
        </fieldset>
        <TextArea
          label="Précisions (facultatif)"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          maxLength={500}
          rows={3}
        />
      </form>
    </Dialog>
  )
}
