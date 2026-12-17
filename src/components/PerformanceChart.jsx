import PropTypes from 'prop-types'
import {
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from 'recharts'
import './PerformanceChart.scss'

/**
 * Radar des performances par type d'activité (US #13).
 * Les libellés sont déjà traduits et rangés dans l'ordre de la maquette par
 * formatPerformance ; Recharts place le premier en haut puis tourne dans le
 * sens des aiguilles d'une montre.
 * @param {Object} props
 * @param {Array<{kind: string, value: number}>} props.data - données formatées par formatPerformance
 */
function PerformanceChart({ data }) {
  return (
    <section className="performance-chart" aria-label="Performances par type d'activité">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="68%">
          <PolarGrid radialLines={false} stroke="#ffffff" />
          {/* Axe des valeurs caché : il fixe seulement le nombre d'hexagones */}
          <PolarRadiusAxis tick={false} axisLine={false} tickCount={6} />
          <PolarAngleAxis dataKey="kind" tickLine={false} tick={{ fill: '#ffffff', fontSize: 12 }} />
          <Radar dataKey="value" fill="#ff0101" fillOpacity={0.7} stroke="none" />
        </RadarChart>
      </ResponsiveContainer>
    </section>
  )
}

PerformanceChart.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      kind: PropTypes.string.isRequired,
      value: PropTypes.number.isRequired,
    }),
  ).isRequired,
}

export default PerformanceChart
