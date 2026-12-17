import PropTypes from 'prop-types'
import { useUserData } from '../hooks/useUserData.js'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import KeyDataCard from '../components/KeyDataCard.jsx'
import ActivityChart from '../components/ActivityChart.jsx'
import AverageSessionsChart from '../components/AverageSessionsChart.jsx'
import PerformanceChart from '../components/PerformanceChart.jsx'
import ScoreChart from '../components/ScoreChart.jsx'
import caloriesIcon from '../assets/icon-calories.svg'
import proteinIcon from '../assets/icon-protein.svg'
import carbsIcon from '../assets/icon-carbs.svg'
import fatIcon from '../assets/icon-fat.svg'
import './Dashboard.scss'

// Icône de chaque chiffre clé, selon le "type" donné par formatUser
const KEY_DATA_ICONS = {
  calories: caloriesIcon,
  protein: proteinIcon,
  carbs: carbsIcon,
  fat: fatIcon,
}

/**
 * Tableau de bord d'un utilisateur : salutation, graphiques et chiffres clés.
 * Trois états : chargement, erreur, données affichées.
 * @param {Object} props
 * @param {number|null} props.userId - id de l'utilisateur à afficher (null si invalide)
 */
function Dashboard({ userId }) {
  const { data, isLoading, error } = useUserData(userId)

  if (isLoading) {
    return <Loader />
  }

  if (error) {
    return (
      <ErrorMessage message="Impossible de récupérer les données de cet utilisateur. Vérifiez l'adresse ou réessayez plus tard." />
    )
  }

  return (
    <div className="dashboard">
      <h1 className="dashboard__title">
        Bonjour <span className="dashboard__name">{data.user.firstName}</span>
      </h1>
      <p className="dashboard__subtitle">Félicitations ! Vous avez explosé vos objectifs hier 👏</p>

      <div className="dashboard__content">
        <div className="dashboard__charts">
          <ActivityChart data={data.activity} />
          <div className="dashboard__small-charts">
            <AverageSessionsChart data={data.averageSessions} />
            <PerformanceChart data={data.performance} />
            <ScoreChart score={data.user.score} />
          </div>
        </div>
        <div className="dashboard__key-data">
          {data.user.keyData.map((item) => (
            <KeyDataCard
              key={item.type}
              icon={KEY_DATA_ICONS[item.type]}
              value={item.value}
              unit={item.unit}
              label={item.label}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

Dashboard.propTypes = {
  // Pas isRequired : null signifie « id invalide », géré par un message d'erreur
  userId: PropTypes.number,
}

export default Dashboard
