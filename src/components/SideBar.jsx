import yogaIcon from '../assets/icon-yoga.svg'
import swimIcon from '../assets/icon-swim.svg'
import bikeIcon from '../assets/icon-bike.svg'
import dumbbellIcon from '../assets/icon-dumbbell.svg'
import './SideBar.scss'

const ACTIVITIES = [
  { label: 'Yoga', icon: yogaIcon },
  { label: 'Natation', icon: swimIcon },
  { label: 'Vélo', icon: bikeIcon },
  { label: 'Musculation', icon: dumbbellIcon },
]

/**
 * Barre verticale de gauche : icônes des activités et copyright.
 * Comme la navigation du haut (US #2 au backlog), les icônes sont
 * affichées sans action pour l'instant.
 */
function SideBar() {
  return (
    <aside className="sidebar">
      <ul className="sidebar__list">
        {ACTIVITIES.map(({ label, icon }) => (
          <li key={label}>
            {/* alt vide : icônes décoratives, sans action pour l'instant */}
            <img className="sidebar__icon" src={icon} alt="" />
          </li>
        ))}
      </ul>
      <p className="sidebar__copyright">Copyright, SportSee 2020</p>
    </aside>
  )
}

export default SideBar
