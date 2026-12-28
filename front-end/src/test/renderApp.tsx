import { render } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { MockStoreProvider } from '../mocks/MockStoreProvider'
import { routes } from '../router'

/** Monte toute l'application (layouts + store factice) sur une URL donnée. */
export function renderApp(path = '/') {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(
    <MockStoreProvider>
      <RouterProvider router={router} />
    </MockStoreProvider>,
  )
  return router
}
