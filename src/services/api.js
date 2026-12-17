// Adresse du back-end, réglable dans le fichier .env (voir .env.example)
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

/**
 * Appelle l'API et renvoie le contenu du champ "data" de la réponse.
 * fetch ne rejette pas la promesse sur une erreur HTTP (404, 500...) :
 * on vérifie donc nous-mêmes response.ok.
 * @param {string} path - chemin de l'endpoint, par exemple "/user/12"
 * @returns {Promise<Object>}
 * @throws {Error} si l'API ne répond pas ou renvoie une erreur
 */
async function fetchData(path) {
  const response = await fetch(`${API_URL}${path}`)

  if (!response.ok) {
    throw new Error(`Erreur ${response.status} sur ${path}`)
  }

  const json = await response.json()

  if (!json?.data) {
    throw new Error(`Réponse sans données sur ${path}`)
  }
  return json.data
}

/**
 * @param {number} userId
 * @returns {Promise<Object>} GET /user/:id
 */
export function fetchUser(userId) {
  return fetchData(`/user/${userId}`)
}

/**
 * @param {number} userId
 * @returns {Promise<Object>} GET /user/:id/activity
 */
export function fetchActivity(userId) {
  return fetchData(`/user/${userId}/activity`)
}

/**
 * @param {number} userId
 * @returns {Promise<Object>} GET /user/:id/average-sessions
 */
export function fetchAverageSessions(userId) {
  return fetchData(`/user/${userId}/average-sessions`)
}

/**
 * @param {number} userId
 * @returns {Promise<Object>} GET /user/:id/performance
 */
export function fetchPerformance(userId) {
  return fetchData(`/user/${userId}/performance`)
}
