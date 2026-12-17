import logo from '../assets/sportsee-logo.svg'
import './Header.scss'

const NAV_ITEMS = ['Accueil', 'Profil', 'Réglage', 'Communauté']

/**
 * Bandeau du haut : logo et navigation horizontale.
 * La navigation (US #1) est au backlog : elle est affichée comme sur la
 * maquette mais ne mène encore nulle part.
 */
function Header() {
  return (
    <header className="header">
      <img className="header__logo" src={logo} alt="SportSee" />
      <nav className="header__nav" aria-label="Navigation principale">
        <ul className="header__list">
          {NAV_ITEMS.map((item) => (
            <li key={item} className="header__item">
              {item}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
