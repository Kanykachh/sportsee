import PropTypes from 'prop-types'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts'
import SessionsTooltip from './SessionsTooltip.jsx'
import SessionsCursor from './SessionsCursor.jsx'
import { CHART_COLORS } from '../styles/chartColors.js'
import './AverageSessionsChart.scss'

/**
 * Courbe de la durée moyenne des sessions par jour de la semaine (US #12).
 * Les jours (L à D) sont en abscisse et la durée en ordonnée : l'US parle
 * de l'inverse, mais c'est ce que contiennent les données de l'API.
 * @param {Object} props
 * @param {Array<{day: string, sessionLength: number}>} props.data - données formatées par formatAverageSessions
 */
function AverageSessionsChart({ data }) {
  return (
    <section className="sessions-chart">
      <h2 className="sessions-chart__title">Durée moyenne des sessions</h2>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 80, right: 0, bottom: 16, left: 0 }}>
          {/* Dégradé de la courbe : plus transparente à gauche, comme sur la maquette */}
          <defs>
            <linearGradient id="sessionsLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={CHART_COLORS.white} stopOpacity={0.4} />
              <stop offset="100%" stopColor={CHART_COLORS.white} stopOpacity={1} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: CHART_COLORS.whiteTransparent, fontSize: 12 }}
            padding={{ left: 14, right: 14 }}
          />
          {/* Axe caché : il sert seulement à garder de la marge au-dessus de la courbe */}
          <YAxis hide domain={['dataMin - 10', 'dataMax + 20']} />
          <Tooltip content={<SessionsTooltip />} cursor={<SessionsCursor />} />
          <Line
            type="natural"
            dataKey="sessionLength"
            stroke="url(#sessionsLine)"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: CHART_COLORS.white, stroke: 'rgba(255, 255, 255, 0.3)', strokeWidth: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </section>
  )
}

AverageSessionsChart.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      day: PropTypes.string.isRequired,
      sessionLength: PropTypes.number.isRequired,
    }),
  ).isRequired,
}

export default AverageSessionsChart
