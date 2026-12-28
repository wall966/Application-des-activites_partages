import { Link } from 'react-router'
import { buttonClass } from '../components/ui/buttonClass'
import { PageHero } from '../components/ui/PageHero'

export function NotFoundPage() {
  return (
    <>
      <PageHero eyebrow="Erreur 404" title="Cette page s'est perdue en chemin">
        <p>L'adresse est peut-être incorrecte, ou la page n'existe plus.</p>
        <Link to="/" className={buttonClass('onPrimary')}>
          Retour à l'accueil
        </Link>
      </PageHero>
    </>
  )
}
