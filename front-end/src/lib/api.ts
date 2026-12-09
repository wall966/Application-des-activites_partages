import axios from 'axios'

/**
 * Client HTTP vers l'API Laravel.
 * withCredentials est utile si Sanctum est en mode cookie SPA (décision phase 0) ;
 * en mode token, on ajoutera plutôt un header Authorization.
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api',
  withCredentials: true,
  withXSRFToken: true,
  headers: { Accept: 'application/json' },
})
