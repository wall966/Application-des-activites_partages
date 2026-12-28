import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderApp } from '../test/renderApp'

const postAuthors = () =>
  screen.getAllByRole('article').map((article) => within(article).getAllByRole('link')[0]!.textContent)

describe("Page d'accueil", () => {
  it('affiche le titre et le fil des comptes suivis (et mes posts)', () => {
    renderApp('/')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Bonjour, voici ce qui se passe dans tes passions')
    expect(postAuthors()).toEqual([
      'Karim Benali',
      'Léa Martin',
      'Nora Petit',
      'Marc Leroy',
      'Alex Fontaine',
      'Alex Fontaine',
    ])
  })

  it('filtre le fil par passion', async () => {
    renderApp('/')
    await userEvent.click(screen.getByRole('button', { name: /Céramique/ }))
    expect(postAuthors()).toEqual(['Léa Martin'])
    expect(screen.getByRole('button', { name: /Céramique/ })).toHaveAttribute('aria-pressed', 'true')

    await userEvent.click(screen.getByRole('button', { name: 'Tout' }))
    expect(screen.getAllByRole('article')).toHaveLength(6)
  })

  it('trie par nombre de likes', async () => {
    renderApp('/')
    await userEvent.click(screen.getByRole('button', { name: 'Plus aimés' }))
    expect(postAuthors()[0]).toBe('Nora Petit') // 31 likes
  })

  it('like et unlike un post', async () => {
    renderApp('/')
    const like = screen.getByRole('button', { name: "J'aime, 24" })
    await userEvent.click(like)
    expect(like).toHaveAttribute('aria-pressed', 'true')
    expect(like).toHaveAccessibleName("J'aime, 25")
    await userEvent.click(like)
    expect(like).toHaveAccessibleName("J'aime, 24")
  })

  it("suivre une suggestion ajoute ses posts au fil", async () => {
    renderApp('/')
    expect(postAuthors()).not.toContain('Sofia Diaz')
    const follow = screen.getByRole('button', { name: 'Suivre Sofia Diaz' })
    await userEvent.click(follow)
    expect(follow).toHaveAttribute('aria-pressed', 'true')
    expect(follow).toHaveTextContent('Suivi')
    expect(postAuthors()).toContain('Sofia Diaz')
  })

  it('bloquer un auteur retire ses posts du fil', async () => {
    renderApp('/')
    const karimPost = screen.getAllByRole('article')[0]!
    await userEvent.click(within(karimPost).getByRole('button', { name: 'Options du post' }))
    await userEvent.click(screen.getByRole('button', { name: 'Bloquer Karim Benali' }))
    await userEvent.click(screen.getByRole('button', { name: 'Bloquer' }))
    expect(postAuthors()).not.toContain('Karim Benali')
  })
})
