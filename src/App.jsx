import { useEffect, useState } from 'react'
import {
  BoutonsPartage,
  ContenuExterne,
  MentionsLegales,
  PiedDePageLegal,
  PolitiqueConfidentialite,
  RegistreTraitements,
  compterPageVue,
  demarrerMesureAudience,
} from './conformite'
import './conformite/conformite.css'

// Démonstration du kit. Dans le site de l'équipe, on branche ces pages
// sur son propre routeur (react-router, etc.).
const PAGES = {
  '': Accueil,
  'mentions-legales': MentionsLegales,
  confidentialite: PolitiqueConfidentialite,
  registre: RegistreTraitements,
}

function routeActuelle() {
  return window.location.hash.replace(/^#\/?/, '')
}

export default function App() {
  const [route, setRoute] = useState(routeActuelle)

  useEffect(() => {
    demarrerMesureAudience()
    const surChangement = () => {
      setRoute(routeActuelle())
      window.scrollTo(0, 0)
      compterPageVue()
    }
    window.addEventListener('hashchange', surChangement)
    return () => window.removeEventListener('hashchange', surChangement)
  }, [])

  const Page = PAGES[route] ?? Accueil
  return (
    <>
      <header className="entete">
        <a href="#/">Accueil</a>
      </header>
      <main className="contenu">
        <Page />
      </main>
      <PiedDePageLegal />
    </>
  )
}

function Accueil() {
  return (
    <article>
      <h1>Conforme by design — démonstration</h1>
      <p>
        Cette page montre le kit de conformité qui sera intégré au site du sujet national : boutons de partage sans
        traceur, contenu externe chargé seulement après un clic, mesure d'audience anonyme et pages légales générées
        depuis une seule configuration.
      </p>
      <BoutonsPartage />
      <h2>Exemple de vidéo externe</h2>
      <ContenuExterne
        service="YouTube"
        titre="Vidéo de démonstration"
        src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"
      />
    </article>
  )
}
