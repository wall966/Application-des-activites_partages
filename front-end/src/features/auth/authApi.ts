import { api } from '../../lib/api'
import { clearToken, setToken } from '../../lib/token'

/** Contrat d'API d'authentification proposé au back (à valider ensemble). */
export type ApiUser = {
  id: number
  name: string
  email: string
  email_verified_at: string | null
}

type AuthResponse = { user: ApiUser; token: string }

/** Erreur 422 de Laravel : { message, errors: { champ: [messages] } } */
export type ValidationErrors = Record<string, string[]>

export type RegisterPayload = {
  name: string
  email: string
  password: string
  password_confirmation: string
  birthdate: string // AAAA-MM-JJ
  accept_terms: boolean
  accept_marketing: boolean
}

export async function register(payload: RegisterPayload) {
  const { data } = await api.post<AuthResponse>('/register', payload)
  setToken(data.token)
  return data.user
}

export async function login(email: string, password: string) {
  const { data } = await api.post<AuthResponse>('/login', { email, password })
  setToken(data.token)
  return data.user
}

export async function logout() {
  try {
    await api.post('/logout')
  } finally {
    clearToken()
  }
}

export async function fetchCurrentUser() {
  const { data } = await api.get<{ user: ApiUser }>('/user')
  return data.user
}
