import axios from 'axios'
import { clearToken, getToken } from './token'

/** Adresse de Laravel vue par le navigateur (et non le nom du service Docker). */
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

/**
 * Client HTTP vers l'API Laravel, Sanctum en mode token Bearer.
 * Accept: application/json → Laravel renvoie des erreurs JSON (422, 401) au lieu de rediriger.
 */
export const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: { Accept: 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(undefined, (error) => {
  // token expiré ou révoqué : on l'oublie, la page de connexion prendra le relais
  if (axios.isAxiosError(error) && error.response?.status === 401) clearToken()
  return Promise.reject(error)
})
