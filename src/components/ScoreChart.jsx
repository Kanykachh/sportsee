import PropTypes from 'prop-types'
import { ResponsiveContainer, RadialBarChart, RadialBar, PolarAngleAxis } from 'recharts'
import { CHART_COLORS } from '../styles/chartColors.js'
import './ScoreChart.scss'

/**
 * Jauge circulaire du score du jour (US #14).
 * L'arc part du haut et tourne vers la gauche, comme sur la maquette.
 * @param {Object} props
 * @param {number} props.score - part de l'objectif atteinte, entre 0 et 1 (0.12 = 12 %)
 */
function ScoreChart({ score }) {
  const percentage = Math.round(score * 100)
  // RadialBarChart attend un tableau, même pour une seule valeur
  const data = [{ value: percentage }]

  return (
    <section className="score-chart">
      <h2 className="score-chart__title">Score</h2>

      {/* Cercle blanc derrière l'arc, avec le texte au centre */}
      <div className="score-chart__center">
        <p>
          <span className="score-chart__percentage">{percentage}%</span>
          <br />
          de votre
          <br />
          objectif
        </p>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          data={data}
          innerRadius="70%"
          outerRadius="80%"
          startAngle={90}
          endAngle={450}
          barSize={10}
        >
          {/* Échelle de 0 à 100 : sans elle, l'arc ferait toujours un tour complet */}
          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
          <RadialBar dataKey="value" fill={CHART_COLORS.redScore} cornerRadius={5} />
        </RadialBarChart>
      </ResponsiveContainer>
    </section>
  )
}

ScoreChart.propTypes = {
  score: PropTypes.number.isRequired,
}

export default ScoreChart
