import { Button } from '../../components/ui/Button'
import { Dialog } from '../../components/ui/Dialog'

type Props = {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  name: string
}

export function BlockDialog({ open, onClose, onConfirm, name }: Props) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={`Bloquer ${name} ?`}
      actions={
        <>
          <Button variant="ghost" onClick={onClose}>
            Annuler
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              onConfirm()
              onClose()
            }}
          >
            Bloquer
          </Button>
        </>
      }
    >
      <p>
        {name} ne pourra plus voir ton profil ni interagir avec toi, et tu ne verras plus ses posts. Tu ne suivras plus
        cette personne. Elle ne sera pas prévenue.
      </p>
      <p>Tu peux débloquer à tout moment depuis les paramètres.</p>
    </Dialog>
  )
}
