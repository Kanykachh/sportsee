import PropTypes from 'prop-types'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import ActivityTooltip from './ActivityTooltip.jsx'
import './ActivityChart.scss'

// Couleurs de la maquette (Recharts attend des couleurs en JavaScript)
const COLORS = {
  kilogram: '#282d30',
  calories: '#e60000',
  grid: '#dedede',
  axisText: '#9b9eac',
  cursor: 'rgba(196, 196, 196, 0.5)',
}

/**
 * Graphique en barres de l'activité quotidienne : poids et calories par jour (US #11).
 * Le poids et les calories n'ont pas la même échelle (environ 70 kg contre
 * 300 kCal) : chaque série a donc son propre axe vertical. Seul celui du
 * poids est affiché, comme sur la maquette.
 * @param {Object} props
 * @param {Array<{day: number, kilogram: number, calories: number}>} props.data - données formatées par formatActivity
 */
function ActivityChart({ data }) {
  return (
    <section className="activity-chart">
      <header className="activity-chart__header">
        <h2 className="activity-chart__title">Activité quotidienne</h2>
        <ul className="activity-chart__legend">
          <li className="activity-chart__legend-item activity-chart__legend-item--kilogram">Poids (kg)</li>
          <li className="activity-chart__legend-item activity-chart__legend-item--calories">
            Calories brûlées (kCal)
          </li>
        </ul>
      </header>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} barGap={8} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={COLORS.grid} />
          <XAxis
            dataKey="day"
            tickLine={false}
            stroke={COLORS.grid}
            tick={{ fill: COLORS.axisText, fontSize: 14 }}
            tickMargin={16}
          />
          <YAxis
            yAxisId="kilogram"
            dataKey="kilogram"
            orientation="right"
            domain={['dataMin - 1', 'dataMax + 1']}
            allowDecimals={false}
            tickCount={3}
            axisLine={false}
            tickLine={false}
            tick={{ fill: COLORS.axisText, fontSize: 14 }}
            tickMargin={30}
          />
          <YAxis yAxisId="calories" dataKey="calories" hide domain={[0, 'dataMax + 50']} />
          <Tooltip content={<ActivityTooltip />} cursor={{ fill: COLORS.cursor }} offset={30} />
          <Bar
            yAxisId="kilogram"
            dataKey="kilogram"
            fill={COLORS.kilogram}
            barSize={7}
            radius={[3, 3, 0, 0]}
          />
          <Bar
            yAxisId="calories"
            dataKey="calories"
            fill={COLORS.calories}
            barSize={7}
            radius={[3, 3, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </section>
  )
}

ActivityChart.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      day: PropTypes.number.isRequired,
      kilogram: PropTypes.number.isRequired,
      calories: PropTypes.number.isRequired,
    }),
  ).isRequired,
}

export default ActivityChart
