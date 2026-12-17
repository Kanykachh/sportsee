import {
  getMockUser,
  getMockActivity,
  getMockAverageSessions,
  getMockPerformance,
} from './mockApi.js'
import { fetchUser, fetchActivity, fetchAverageSessions, fetchPerformance } from './api.js'

// Point d'entrée unique pour les données d'un utilisateur.
// VITE_USE_MOCK=true dans le fichier .env : données simulées.
// Sinon : API réelle. Les composants ne voient pas la différence.
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

/**
 * @param {number} userId
 * @returns {Promise<Object>} infos, score et chiffres clés (données brutes)
 */
export function getUser(userId) {
  return USE_MOCK ? getMockUser(userId) : fetchUser(userId)
}

/**
 * @param {number} userId
 * @returns {Promise<Object>} activité quotidienne (données brutes)
 */
export function getActivity(userId) {
  return USE_MOCK ? getMockActivity(userId) : fetchActivity(userId)
}

/**
 * @param {number} userId
 * @returns {Promise<Object>} durée moyenne des sessions (données brutes)
 */
export function getAverageSessions(userId) {
  return USE_MOCK ? getMockAverageSessions(userId) : fetchAverageSessions(userId)
}

/**
 * @param {number} userId
 * @returns {Promise<Object>} performances par type d'activité (données brutes)
 */
export function getPerformance(userId) {
  return USE_MOCK ? getMockPerformance(userId) : fetchPerformance(userId)
}
