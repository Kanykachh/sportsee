import PropTypes from 'prop-types'
import { useUserData } from '../hooks/useUserData.js'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import './Dashboard.scss'

/**
 * Tableau de bord d'un utilisateur : salutation, graphiques et chiffres clés.
 * Trois états : chargement, erreur, données affichées.
 * @param {Object} props
 * @param {number} props.userId - id de l'utilisateur à afficher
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
      <p className="dashboard__subtitle">Félicitation ! Vous avez explosé vos objectifs hier 👏</p>
    </div>
  )
}

Dashboard.propTypes = {
  userId: PropTypes.number.isRequired,
}

export default Dashboard
