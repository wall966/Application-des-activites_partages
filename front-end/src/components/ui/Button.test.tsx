import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button'

describe('Button', () => {
  it('appelle onClick au clic', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Publier</Button>)
    await userEvent.click(screen.getByRole('button', { name: 'Publier' }))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('ne réagit pas quand il est désactivé', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick} disabled>Publier</Button>)
    await userEvent.click(screen.getByRole('button', { name: 'Publier' }))
    expect(onClick).not.toHaveBeenCalled()
  })
})
