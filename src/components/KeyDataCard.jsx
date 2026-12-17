import PropTypes from 'prop-types'
import './KeyDataCard.scss'

// La maquette affiche "1,930kCal" : séparateur des milliers à l'anglaise
const numberFormat = new Intl.NumberFormat('en-US')

/**
 * Carte d'un chiffre clé : icône, valeur avec son unité, libellé.
 * @param {Object} props
 * @param {string} props.icon - URL de l'icône (carré coloré)
 * @param {number} props.value - valeur, par exemple 1930
 * @param {string} props.unit - unité collée à la valeur ("kCal" ou "g")
 * @param {string} props.label - libellé sous la valeur ("Calories")
 */
function KeyDataCard({ icon, value, unit, label }) {
  return (
    <article className="key-data-card">
      <img className="key-data-card__icon" src={icon} alt="" />
      <div>
        <p className="key-data-card__value">
          {numberFormat.format(value)}
          {unit}
        </p>
        <p className="key-data-card__label">{label}</p>
      </div>
    </article>
  )
}

KeyDataCard.propTypes = {
  icon: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
  unit: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
}

export default KeyDataCard
