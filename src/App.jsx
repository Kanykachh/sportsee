import Header from './components/Header.jsx'
import SideBar from './components/SideBar.jsx'
import './App.scss'

/**
 * Structure de la page : bandeau en haut, barre verticale à gauche,
 * tableau de bord à droite.
 */
function App() {
  return (
    <div className="app">
      <Header />
      <div className="app__body">
        <SideBar />
        <main className="app__content">
          <h1>Tableau de bord</h1>
        </main>
      </div>
    </div>
  )
}

export default App
