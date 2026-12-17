import PropTypes from 'prop-types'
import './ErrorMessage.scss'

/**
 * Message d'erreur affiché à la place du tableau de bord.
 * @param {Object} props
 * @param {string} props.message - texte à afficher
 */
function ErrorMessage({ message }) {
  return (
    <div className="error-message" role="alert">
      <h1 className="error-message__title">Oups !</h1>
      <p className="error-message__text">{message}</p>
    </div>
  )
}

ErrorMessage.propTypes = {
  message: PropTypes.string.isRequired,
}

export default ErrorMessage
