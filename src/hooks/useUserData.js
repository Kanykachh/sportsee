import { useEffect, useState } from 'react'
import {
  getUser,
  getActivity,
  getAverageSessions,
  getPerformance,
} from '../services/userService.js'
import {
  formatUser,
  formatActivity,
  formatAverageSessions,
  formatPerformance,
} from '../models/formatters.js'

/**
 * Charge et formate toutes les données du tableau de bord d'un utilisateur.
 * @param {number} userId
 * @returns {{
 *   data: { user: Object, activity: Array, averageSessions: Array, performance: Array } | null,
 *   isLoading: boolean,
 *   error: Error | null
 * }}
 */
export function useUserData(userId) {
  const [state, setState] = useState({ data: null, isLoading: true, error: null })

  useEffect(() => {
    // Si le composant disparaît avant la fin du chargement, on ignore le résultat
    let ignore = false

    async function loadData() {
      try {
        // Les 4 appels partent en même temps ; on attend qu'ils soient tous terminés
        const [user, activity, averageSessions, performance] = await Promise.all([
          getUser(userId),
          getActivity(userId),
          getAverageSessions(userId),
          getPerformance(userId),
        ])

        if (!ignore) {
          setState({
            data: {
              user: formatUser(user),
              activity: formatActivity(activity),
              averageSessions: formatAverageSessions(averageSessions),
              performance: formatPerformance(performance),
            },
            isLoading: false,
            error: null,
          })
        }
      } catch (error) {
        if (!ignore) {
          setState({ data: null, isLoading: false, error })
        }
      }
    }

    loadData()

    return () => {
      ignore = true
    }
  }, [userId])

  return state
}
