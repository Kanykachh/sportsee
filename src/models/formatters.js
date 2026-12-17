// Fonctions qui transforment les données brutes (mock ou API) en données
// prêtes à afficher. Les composants ne reçoivent que ces données formatées :
// si le format de l'API change, seul ce fichier est à modifier.

/**
 * @typedef {Object} KeyData
 * @property {string} type - "calories", "protein", "carbs" ou "fat"
 * @property {string} label - libellé affiché ("Calories", "Protéines"...)
 * @property {number} value
 * @property {string} unit - "kCal" ou "g"
 */

/**
 * @typedef {Object} User
 * @property {number} id
 * @property {string} firstName
 * @property {string} lastName
 * @property {number} age
 * @property {number} score - objectif du jour atteint, entre 0 et 1
 * @property {KeyData[]} keyData
 */

const KEY_DATA_FIELDS = [
  { field: 'calorieCount', type: 'calories', label: 'Calories', unit: 'kCal' },
  { field: 'proteinCount', type: 'protein', label: 'Protéines', unit: 'g' },
  { field: 'carbohydrateCount', type: 'carbs', label: 'Glucides', unit: 'g' },
  { field: 'lipidCount', type: 'fat', label: 'Lipides', unit: 'g' },
]

/**
 * Données principales d'un utilisateur.
 * Les chiffres clés viennent de /user/:id (keyData) : l'US #10 cite
 * /user/:id/activity, mais cet endpoint ne contient que le poids et les calories par jour.
 * Le score n'a pas le même nom selon l'utilisateur ("todayScore" pour 12,
 * "score" pour 18) : on n'en garde qu'un.
 * @param {Object} raw - réponse brute de /user/:id
 * @returns {User}
 */
export function formatUser(raw) {
  const keyData = raw.keyData ?? {}

  return {
    id: raw.id,
    firstName: raw.userInfos?.firstName ?? '',
    lastName: raw.userInfos?.lastName ?? '',
    age: raw.userInfos?.age ?? null,
    score: raw.todayScore ?? raw.score ?? 0,
    keyData: KEY_DATA_FIELDS.map(({ field, type, label, unit }) => ({
      type,
      label,
      value: keyData[field] ?? 0,
      unit,
    })),
  }
}

/**
 * Activité quotidienne. La date "2020-07-01" devient le numéro du jour (1),
 * affiché sous le graphique.
 * @param {Object} raw - réponse brute de /user/:id/activity
 * @returns {Array<{day: number, kilogram: number, calories: number}>}
 */
export function formatActivity(raw) {
  const sessions = raw.sessions ?? []

  return sessions.map((session) => ({
    day: new Date(session.day).getUTCDate(),
    kilogram: session.kilogram ?? 0,
    calories: session.calories ?? 0,
  }))
}

// L'API numérote les jours de 1 (lundi) à 7 (dimanche)
const WEEK_DAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

/**
 * Durée moyenne des sessions. Le numéro du jour devient sa lettre.
 * @param {Object} raw - réponse brute de /user/:id/average-sessions
 * @returns {Array<{day: string, sessionLength: number}>}
 */
export function formatAverageSessions(raw) {
  const sessions = raw.sessions ?? []

  return sessions.map((session) => ({
    day: WEEK_DAYS[session.day - 1] ?? String(session.day),
    sessionLength: session.sessionLength ?? 0,
  }))
}

// Libellés français, dans l'ordre de la maquette : Intensité en haut,
// puis dans le sens des aiguilles d'une montre
const PERFORMANCE_ORDER = [
  { kind: 'intensity', label: 'Intensité' },
  { kind: 'speed', label: 'Vitesse' },
  { kind: 'strength', label: 'Force' },
  { kind: 'endurance', label: 'Endurance' },
  { kind: 'energy', label: 'Énergie' },
  { kind: 'cardio', label: 'Cardio' },
]

/**
 * Performances par type d'activité.
 * L'API donne un numéro ("kind": 1) et, à part, la correspondance numéro →
 * nom anglais ("cardio"). On traduit et on remet dans l'ordre de la maquette.
 * Un type inconnu est gardé, à la fin, avec son nom d'origine.
 * @param {Object} raw - réponse brute de /user/:id/performance
 * @returns {Array<{label: string, value: number}>}
 */
export function formatPerformance(raw) {
  const kindNames = raw.kind ?? {}
  const values = raw.data ?? []

  const performances = values.map((item) => ({
    name: kindNames[item.kind] ?? String(item.kind),
    value: item.value ?? 0,
  }))

  const ordered = PERFORMANCE_ORDER.map(({ kind, label }) => {
    const performance = performances.find((item) => item.name === kind)
    return performance ? { label, value: performance.value } : null
  }).filter(Boolean)

  const knownKinds = PERFORMANCE_ORDER.map(({ kind }) => kind)
  const others = performances
    .filter((item) => !knownKinds.includes(item.name))
    .map((item) => ({ label: item.name, value: item.value }))

  return [...ordered, ...others]
}
