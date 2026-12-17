// Utilisateur affiché si l'URL n'en précise pas
const DEFAULT_USER_ID = 12

/**
 * Lit l'id de l'utilisateur dans l'URL : /?id=18 → 18.
 * Sans paramètre, renvoie l'utilisateur par défaut.
 * @returns {number|null} l'id, ou null s'il n'est pas un entier positif
 * (?id=abc, ?id=1.5...) : la page affichera alors un message d'erreur
 */
export function getUserIdFromUrl() {
  const param = new URLSearchParams(window.location.search).get('id')

  if (param === null) {
    return DEFAULT_USER_ID
  }

  // /^\d+$/ : uniquement des chiffres, pour refuser "1.5", "1e1" ou " "
  const id = Number(param)
  return /^\d+$/.test(param) && id > 0 ? id : null
}
