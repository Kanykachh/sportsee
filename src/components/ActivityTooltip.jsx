import PropTypes from 'prop-types'
import './ActivityTooltip.scss'

/**
 * Infobulle du graphique d'activité : poids et calories du jour survolé.
 * Recharts lui passe "active" et "payload" (les valeurs des deux barres).
 * @param {Object} props
 * @param {boolean} [props.active] - vrai quand une barre est survolée
 * @param {Array<{dataKey: string, value: number}>} [props.payload]
 */
function ActivityTooltip({ active, payload }) {
  if (!active || !payload?.length) {
    return null
  }

  const kilogram = payload.find((item) => item.dataKey === 'kilogram')?.value
  const calories = payload.find((item) => item.dataKey === 'calories')?.value

  return (
    <div className="activity-tooltip">
      <p>{kilogram}kg</p>
      <p>{calories}Kcal</p>
    </div>
  )
}

ActivityTooltip.propTypes = {
  active: PropTypes.bool,
  payload: PropTypes.arrayOf(
    PropTypes.shape({
      dataKey: PropTypes.string,
      value: PropTypes.number,
    }),
  ),
}

export default ActivityTooltip
