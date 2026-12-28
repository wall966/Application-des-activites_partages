import { createBrowserRouter } from 'react-router'
import { AppLayout } from './layouts/AppLayout'
import { AuthLayout } from './layouts/AuthLayout'
import { PublicLayout } from './layouts/PublicLayout'
import { ComposePage } from './pages/ComposePage'
import { DiscoverPage } from './pages/DiscoverPage'
import { FeedPage } from './pages/FeedPage'
import { FollowingPage } from './pages/FollowingPage'
import { ForgotPasswordPage } from './pages/ForgotPasswordPage'
import { LegalPage } from './pages/LegalPage'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { NotificationsPage } from './pages/NotificationsPage'
import { PostPage } from './pages/PostPage'
import { ProfilePage } from './pages/ProfilePage'
import { RegisterPage } from './pages/RegisterPage'
import { ResetPasswordPage } from './pages/ResetPasswordPage'
import { SettingsPage } from './pages/SettingsPage'
import { VerifyEmailPage } from './pages/VerifyEmailPage'

export const routes = [
  // Écrans de compte (non connecté)
  {
    element: <AuthLayout />,
    children: [
      { path: '/connexion', element: <LoginPage /> },
      { path: '/inscription', element: <RegisterPage /> },
      { path: '/verifier-email', element: <VerifyEmailPage /> },
      { path: '/mot-de-passe-oublie', element: <ForgotPasswordPage /> },
      { path: '/reinitialiser-mot-de-passe', element: <ResetPasswordPage /> },
    ],
  },
  // Application (connecté)
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <FeedPage /> },
      { path: 'decouvrir', element: <DiscoverPage /> },
      { path: 'notifications', element: <NotificationsPage /> },
      { path: 'publier', element: <ComposePage /> },
      { path: 'abonnements', element: <FollowingPage /> },
      { path: 'posts/:id', element: <PostPage /> },
      { path: 'profil/:username', element: <ProfilePage /> },
      { path: 'parametres', element: <SettingsPage /> },
    ],
  },
  // Pages publiques
  {
    element: <PublicLayout />,
    children: [
      { path: '/cgu', element: <LegalPage doc="cgu" /> },
      { path: '/confidentialite', element: <LegalPage doc="confidentialite" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]

export const router = createBrowserRouter(routes)
