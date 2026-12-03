// Affiche un contenu tiers (vidéo YouTube, carte…) SEULEMENT après un clic.
// Avant le clic : aucune requête vers le service tiers, donc aucun traceur.
// Usage : <ContenuExterne service="YouTube" titre="Vidéo de présentation"
//           src="https://www.youtube-nocookie.com/embed/ID" />
import { useState } from 'react'
import { autoriser, useAutorise } from './consentement'

export default function ContenuExterne({ service, titre, src, hauteur = 315 }) {
  const toujours = useAutorise(service)
  const [unefois, setUnefois] = useState(false)

  if (toujours || unefois) {
    return <iframe className="contenu-externe" title={titre} src={src} height={hauteur} allowFullScreen />
  }

  return (
    <div className="contenu-externe bloque" style={{ minHeight: hauteur }}>
      <p>
        <strong>{titre}</strong>
        <br />
        Ce contenu est hébergé par {service}. L'afficher permet à {service} de recevoir votre adresse IP et
        éventuellement de déposer des traceurs.
      </p>
      <div className="actions">
        <button type="button" className="bouton" onClick={() => setUnefois(true)}>
          Afficher cette fois
        </button>
        <button type="button" className="bouton secondaire" onClick={() => autoriser(service)}>
          Toujours afficher {service}
        </button>
      </div>
      <p className="petit">
        Ne rien faire = refuser. <a href="#/confidentialite">En savoir plus</a>
      </p>
    </div>
  )
}
