import {
  getMockUser,
  getMockActivity,
  getMockAverageSessions,
  getMockPerformance,
} from './mockApi.js'

// Point d'entrée unique pour les données d'un utilisateur.
// Les composants appellent ces fonctions et ne savent pas d'où viennent les
// données : pour l'instant le mock, plus tard l'API réelle.

/**
 * @param {number} userId
 * @returns {Promise<Object>} infos, score et chiffres clés (données brutes)
 */
export function getUser(userId) {
  return getMockUser(userId)
}

/**
 * @param {number} userId
 * @returns {Promise<Object>} activité quotidienne (données brutes)
 */
export function getActivity(userId) {
  return getMockActivity(userId)
}

/**
 * @param {number} userId
 * @returns {Promise<Object>} durée moyenne des sessions (données brutes)
 */
export function getAverageSessions(userId) {
  return getMockAverageSessions(userId)
}

/**
 * @param {number} userId
 * @returns {Promise<Object>} performances par type d'activité (données brutes)
 */
export function getPerformance(userId) {
  return getMockPerformance(userId)
}
