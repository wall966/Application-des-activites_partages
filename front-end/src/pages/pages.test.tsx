import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderApp } from '../test/renderApp'

describe('Profil', () => {
  it("affiche le profil d'une autre personne avec les passions en commun", () => {
    renderApp('/profil/sofia')
    expect(screen.getByRole('heading', { level: 1, name: 'Sofia Diaz' })).toBeInTheDocument()
    expect(screen.getAllByText('en commun')).toHaveLength(3)
    expect(screen.getByRole('button', { name: 'Suivre Sofia Diaz' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('mon profil propose « Modifier le profil » au lieu de « Suivre »', () => {
    renderApp('/profil/alex')
    expect(screen.getByRole('link', { name: 'Modifier le profil' })).toHaveAttribute('href', '/parametres')
    expect(screen.queryByRole('button', { name: /^Suivre/ })).not.toBeInTheDocument()
  })

  it('profil inconnu : message clair', () => {
    renderApp('/profil/personne')
    expect(screen.getByText("Ce profil n'existe pas")).toBeInTheDocument()
  })
})

describe('Publier', () => {
  it('refuse un post vide ou sans passion', async () => {
    renderApp('/publier')
    await userEvent.click(screen.getByRole('button', { name: 'Publier' }))
    expect(screen.getByText('Écris quelques mots avant de publier.')).toBeInTheDocument()
    expect(screen.getByText('Choisis la passion liée à ton post.')).toBeInTheDocument()
  })

  it('publie un post qui apparaît en haut du fil', async () => {
    renderApp('/publier')
    await userEvent.type(screen.getByLabelText('Ton message'), 'Atelier poterie samedi !')
    await userEvent.click(screen.getByRole('button', { name: 'Céramique' }))
    await userEvent.click(screen.getByRole('button', { name: 'Publier' }))
    const first = screen.getAllByRole('article')[0]!
    expect(within(first).getByText('Atelier poterie samedi !')).toBeInTheDocument()
  })

  it('refuse une photo trop lourde', async () => {
    renderApp('/publier')
    const input = document.querySelector<HTMLInputElement>('input[type="file"]')!
    const big = new File(['x'], 'photo.jpg', { type: 'image/jpeg' })
    Object.defineProperty(big, 'size', { value: 11 * 1024 * 1024 })
    await userEvent.upload(input, big)
    expect(screen.getByText('La photo dépasse 10 Mo.')).toBeInTheDocument()
  })
})

describe('Commentaires', () => {
  it('s’affichent sous le post sans changer de page', async () => {
    renderApp('/')
    const post = within(document.getElementById('post-2-author')!.closest('article')!)
    const toggle = post.getByRole('button', { name: /1 commentaire/ })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(post.getByRole('region', { name: 'Commentaires' })).toBeInTheDocument()
    // toujours sur l'accueil
    expect(screen.getByRole('heading', { level: 1 })).not.toHaveTextContent(/Post de/)
    await userEvent.click(toggle)
    expect(post.queryByRole('region', { name: 'Commentaires' })).not.toBeInTheDocument()
  })

  it('« Répondre » ouvre les commentaires et place le curseur dans le champ', async () => {
    renderApp('/')
    const post = within(document.getElementById('post-2-author')!.closest('article')!)
    await userEvent.click(post.getByRole('button', { name: 'Répondre' }))
    expect(post.getByLabelText('Ton commentaire')).toHaveFocus()
  })

  it('ajoute, modifie puis supprime mon commentaire', async () => {
    renderApp('/')
    const post = within(document.getElementById('post-2-author')!.closest('article')!)
    await userEvent.click(post.getByRole('button', { name: 'Répondre' }))

    await userEvent.type(post.getByLabelText('Ton commentaire'), 'Superbe bol')
    await userEvent.click(post.getByRole('button', { name: 'Envoyer' }))
    expect(post.getByRole('button', { name: /2 commentaires/ })).toBeInTheDocument()

    await userEvent.click(post.getByRole('button', { name: 'Options du commentaire d’Alex Fontaine' }))
    await userEvent.click(screen.getByRole('button', { name: 'Modifier' }))
    const field = post.getByLabelText('Modifier le commentaire')
    await userEvent.clear(field)
    await userEvent.type(field, 'Superbe bol, bravo')
    await userEvent.click(post.getByRole('button', { name: 'Enregistrer' }))
    expect(post.getByText('Superbe bol, bravo')).toBeInTheDocument()

    await userEvent.click(post.getByRole('button', { name: 'Options du commentaire d’Alex Fontaine' }))
    await userEvent.click(screen.getByRole('button', { name: 'Supprimer' }))
    expect(post.getByRole('button', { name: /1 commentaire/ })).toBeInTheDocument()
  })

  it('la page d’un post (lien de notification) ouvre directement les commentaires', () => {
    renderApp('/posts/2')
    expect(screen.getByRole('region', { name: 'Commentaires' })).toBeInTheDocument()
  })
})

describe('Découvrir', () => {
  it('cherche sans tenir compte des accents', async () => {
    renderApp('/decouvrir')
    await userEvent.type(screen.getByRole('searchbox', { name: /Rechercher une personne, une passion ou une ville/ }), 'theo')
    expect(screen.getByText('1 personne')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Théo Nguyen' })).toBeInTheDocument()
  })
})

describe('Notifications', () => {
  it('tout marquer comme lu vide le badge', async () => {
    renderApp('/notifications')
    expect(screen.getByRole('heading', { name: 'Nouvelles (3)' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Tout marquer comme lu' }))
    expect(screen.queryByRole('heading', { name: /Nouvelles/ })).not.toBeInTheDocument()
  })
})

describe('Inscription', () => {
  it('refuse les moins de 18 ans et exige les CGU', async () => {
    renderApp('/inscription')
    const year = new Date().getFullYear() - 16
    await userEvent.type(screen.getByLabelText('Nom ou pseudo'), 'Sam')
    await userEvent.type(screen.getByLabelText('Adresse e-mail'), 'sam@example.com')
    await userEvent.type(screen.getByLabelText('Date de naissance'), `${year}-01-01`)
    await userEvent.type(screen.getByLabelText('Mot de passe'), 'motdepasse')
    await userEvent.click(screen.getByRole('button', { name: 'Créer mon compte' }))
    expect(screen.getByText("Il faut avoir au moins 18 ans pour s'inscrire.")).toBeInTheDocument()
    expect(screen.getByText("Tu dois accepter les conditions d'utilisation pour créer un compte.")).toBeInTheDocument()
  })

  it("mène à la vérification de l'e-mail quand tout est valide", async () => {
    renderApp('/inscription')
    await userEvent.type(screen.getByLabelText('Nom ou pseudo'), 'Sam')
    await userEvent.type(screen.getByLabelText('Adresse e-mail'), 'sam@example.com')
    await userEvent.type(screen.getByLabelText('Date de naissance'), '1990-05-12')
    await userEvent.type(screen.getByLabelText('Mot de passe'), 'motdepasse')
    await userEvent.click(screen.getByRole('checkbox', { name: /J'accepte les conditions/ }))
    await userEvent.click(screen.getByRole('button', { name: 'Créer mon compte' }))
    expect(screen.getByRole('heading', { name: 'Vérifie ta boîte mail' })).toBeInTheDocument()
    expect(screen.getByText('sam@example.com')).toBeInTheDocument()
  })
})
