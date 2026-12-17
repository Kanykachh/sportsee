// Utilisateur affiché si l'URL n'en précise pas
const DEFAULT_USER_ID = 12

/**
 * Lit l'id de l'utilisateur dans l'URL : /?id=18 → 18.
 * Sans paramètre, renvoie l'utilisateur par défaut.
 * @returns {number} l'id lu (NaN si la valeur n'est pas un nombre, ce qui
 * donnera une erreur « utilisateur introuvable »)
 */
export function getUserIdFromUrl() {
  const id = new URLSearchParams(window.location.search).get('id')
  return id === null ? DEFAULT_USER_ID : Number(id)
}
