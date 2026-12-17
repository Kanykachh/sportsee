import PropTypes from 'prop-types'
import './SessionsTooltip.scss'

/**
 * Infobulle de la courbe des sessions : durée du jour survolé.
 * @param {Object} props
 * @param {boolean} [props.active] - vrai quand un point est survolé
 * @param {Array<{value: number}>} [props.payload] - valeur du point survolé
 */
function SessionsTooltip({ active, payload }) {
  if (!active || !payload?.length) {
    return null
  }

  return <p className="sessions-tooltip">{payload[0].value} min</p>
}

SessionsTooltip.propTypes = {
  active: PropTypes.bool,
  payload: PropTypes.arrayOf(PropTypes.shape({ value: PropTypes.number })),
}

export default SessionsTooltip
