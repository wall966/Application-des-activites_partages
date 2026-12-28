import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { MockStoreProvider } from './mocks/MockStoreProvider'
import { router } from './router'
import './styles/global.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MockStoreProvider>
      <RouterProvider router={router} />
    </MockStoreProvider>
  </StrictMode>,
)
