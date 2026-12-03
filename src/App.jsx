import { useState } from 'react'
import Accueil from './screens/Accueil'
import Carte from './screens/Carte'
import Missions from './screens/Missions'
import Vigilance from './screens/Vigilance'

// Les 4 écrans de l'application. Ajouter un écran = ajouter une ligne ici.
const ECRANS = [
  { id: 'accueil', icone: '🏠', titre: 'Accueil', composant: Accueil },
  { id: 'carte', icone: '🗺️', titre: 'Carte', composant: Carte },
  { id: 'missions', icone: '✅', titre: 'Missions', composant: Missions },
  { id: 'vigilance', icone: '❤️', titre: 'Vigilance', composant: Vigilance },
]

export default function App() {
  const [ecranActif, setEcranActif] = useState('accueil')
  const Ecran = ECRANS.find((e) => e.id === ecranActif).composant

  return (
    <div className="app">
      <main className="contenu">
        <Ecran />
      </main>
      <nav className="barre-nav">
        {ECRANS.map((e) => (
          <button
            key={e.id}
            className={e.id === ecranActif ? 'actif' : ''}
            onClick={() => setEcranActif(e.id)}
          >
            <span className="icone">{e.icone}</span>
            <span>{e.titre}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
