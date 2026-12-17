import {
  USER_MAIN_DATA,
  USER_ACTIVITY,
  USER_AVERAGE_SESSIONS,
  USER_PERFORMANCE,
} from './mockData.js'

/**
 * Cherche l'élément d'un utilisateur dans un tableau du mock.
 * Se comporte comme l'API : promesse résolue avec les données,
 * ou rejetée si l'utilisateur n'existe pas (l'API répond alors 404).
 * @param {Array<Object>} list - un des tableaux de mockData
 * @param {string} idKey - nom du champ qui contient l'id ("id" ou "userId")
 * @param {number} userId
 * @returns {Promise<Object>}
 */
function findInMock(list, idKey, userId) {
  const item = list.find((element) => element[idKey] === userId)

  if (!item) {
    return Promise.reject(new Error(`Utilisateur ${userId} introuvable`))
  }
  return Promise.resolve(item)
}

/**
 * Données principales (infos, score, chiffres clés), comme GET /user/:id.
 * @param {number} userId
 * @returns {Promise<Object>}
 */
export function getMockUser(userId) {
  return findInMock(USER_MAIN_DATA, 'id', userId)
}

/**
 * Activité quotidienne, comme GET /user/:id/activity.
 * @param {number} userId
 * @returns {Promise<Object>}
 */
export function getMockActivity(userId) {
  return findInMock(USER_ACTIVITY, 'userId', userId)
}

/**
 * Durée moyenne des sessions, comme GET /user/:id/average-sessions.
 * @param {number} userId
 * @returns {Promise<Object>}
 */
export function getMockAverageSessions(userId) {
  return findInMock(USER_AVERAGE_SESSIONS, 'userId', userId)
}

/**
 * Performances par type d'activité, comme GET /user/:id/performance.
 * @param {number} userId
 * @returns {Promise<Object>}
 */
export function getMockPerformance(userId) {
  return findInMock(USER_PERFORMANCE, 'userId', userId)
}
