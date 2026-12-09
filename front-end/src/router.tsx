import { createBrowserRouter } from 'react-router'
import { AppLayout } from './layouts/AppLayout'
import { DiscoverPage } from './pages/DiscoverPage'
import { FeedPage } from './pages/FeedPage'
import { ForgotPasswordPage } from './pages/ForgotPasswordPage'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProfilePage } from './pages/ProfilePage'
import { RegisterPage } from './pages/RegisterPage'
import { SettingsPage } from './pages/SettingsPage'

export const router = createBrowserRouter([
  // Pages publiques (hors layout connecté)
  { path: '/connexion', element: <LoginPage /> },
  { path: '/inscription', element: <RegisterPage /> },
  { path: '/mot-de-passe-oublie', element: <ForgotPasswordPage /> },
  // Pages de l'application
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <FeedPage /> },
      { path: 'decouvrir', element: <DiscoverPage /> },
      { path: 'profil/:username', element: <ProfilePage /> },
      { path: 'parametres', element: <SettingsPage /> },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])
