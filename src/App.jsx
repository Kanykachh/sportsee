import Header from './components/Header.jsx'
import SideBar from './components/SideBar.jsx'
import Dashboard from './pages/Dashboard.jsx'
import { getUserIdFromUrl } from './utils/getUserIdFromUrl.js'
import './App.scss'

/**
 * Structure de la page : bandeau en haut, barre verticale à gauche,
 * tableau de bord à droite.
 */
function App() {
  const userId = getUserIdFromUrl()

  return (
    <div className="app">
      <Header />
      <div className="app__body">
        <SideBar />
        <main className="app__content">
          <Dashboard userId={userId} />
        </main>
      </div>
    </div>
  )
}

export default App
