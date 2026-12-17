import PropTypes from 'prop-types'
import { Rectangle } from 'recharts'
import { CHART_COLORS } from '../styles/chartColors.js'

/**
 * Zone assombrie à droite du point survolé (effet de la maquette).
 * Recharts passe à ce composant la position du point ("points") et la
 * taille de la zone du graphique.
 * @param {Object} props
 * @param {Array<{x: number, y: number}>} [props.points] - position du curseur
 * @param {number} [props.width] - largeur de la zone du graphique
 * @param {number} [props.height] - hauteur de la zone du graphique
 */
function SessionsCursor({ points, width, height }) {
  if (!points?.length) {
    return null
  }

  // Le rectangle part du point et va jusqu'au bord droit ; ce qui dépasse
  // du graphique est coupé par le cadre arrondi
  return (
    <Rectangle
      x={points[0].x}
      y={0}
      width={width}
      height={height * 2}
      fill={CHART_COLORS.black}
      fillOpacity={0.1}
    />
  )
}

SessionsCursor.propTypes = {
  points: PropTypes.arrayOf(PropTypes.shape({ x: PropTypes.number, y: PropTypes.number })),
  width: PropTypes.number,
  height: PropTypes.number,
}

export default SessionsCursor
