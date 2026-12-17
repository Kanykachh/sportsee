import './Loader.scss'

/**
 * Message affiché pendant le chargement des données.
 */
function Loader() {
  return (
    <p className="loader" role="status">
      Chargement des données…
    </p>
  )
}

export default Loader
