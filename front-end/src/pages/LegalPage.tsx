import { Card } from '../components/ui/Card'
import { PageHero } from '../components/ui/PageHero'
import styles from './LegalPage.module.css'

type Doc = 'cgu' | 'confidentialite'

const docs: Record<Doc, { title: string; version: string; sections: { title: string; todo: string }[] }> = {
  cgu: {
    title: "Conditions générales d'utilisation",
    version: 'Version 0.1 (brouillon)',
    sections: [
      { title: 'Objet du service', todo: 'Décrire Walyzon et le périmètre du service.' },
      { title: 'Inscription et âge minimum', todo: 'Service réservé aux personnes de 18 ans et plus ; vérification e-mail.' },
      { title: 'Règles de conduite', todo: 'Contenus interdits, respect des autres membres.' },
      { title: 'Signalement et modération', todo: 'Fonctionnement des signalements et décisions possibles.' },
      { title: 'Suppression du compte', todo: 'Comment supprimer son compte et ce qui est effacé.' },
      { title: 'Responsabilité et contact', todo: 'Éditeur, hébergeur, adresse de contact.' },
    ],
  },
  confidentialite: {
    title: 'Politique de confidentialité',
    version: 'Version 0.1 (brouillon)',
    sections: [
      { title: 'Données collectées', todo: 'Compte, profil, passions, posts, photos, journaux techniques minimisés.' },
      { title: 'Finalités et bases légales', todo: 'Pour chaque usage : pourquoi et sur quelle base légale.' },
      { title: 'Sous-traitants', todo: 'Hébergeur API/BDD, Cloudflare R2 (région UE), fournisseur e-mail, Vercel.' },
      { title: 'Durées de conservation', todo: 'Règles de conservation et de suppression, y compris des médias.' },
      { title: 'Tes droits', todo: 'Accès, export, rectification, effacement, opposition ; réclamation CNIL.' },
      { title: 'Contact', todo: 'Adresse pour exercer ses droits.' },
    ],
  },
}

export function LegalPage({ doc }: { doc: Doc }) {
  const { title, version, sections } = docs[doc]
  return (
    <>
      <PageHero overlap titleId="legal-title" eyebrow={version} title={title} />
      <div className="container container-narrow overlap">
        <Card as="article" aria-labelledby="legal-title">
          <p className={styles.warning}>
            Document en cours de rédaction : à faire valider par un professionnel avant le lancement public.
          </p>
          {sections.map((s, i) => (
            <section key={s.title} className={styles.section}>
              <h2 className={styles.heading}>
                {i + 1}. {s.title}
              </h2>
              <p className={styles.todo}>À rédiger : {s.todo}</p>
            </section>
          ))}
        </Card>
      </div>
    </>
  )
}
