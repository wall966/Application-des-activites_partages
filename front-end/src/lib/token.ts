/**
 * Stockage du token Sanctum.
 * localStorage est lisible par tout script de la page : à protéger contre les XSS
 * (pas de dangerouslySetInnerHTML, CSP). À remplacer par le mode cookie SPA
 * quand le front et l'API partageront un domaine.
 */
const KEY = 'walyzon_token'

export const getToken = () => localStorage.getItem(KEY)
export const setToken = (token: string) => localStorage.setItem(KEY, token)
export const clearToken = () => localStorage.removeItem(KEY)
