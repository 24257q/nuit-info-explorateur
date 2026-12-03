// Boutons de partage SANS traceur : de simples liens <a>.
// Aucun script ni image n'est chargé depuis les réseaux sociaux.
import { reseauxPartage } from './config'

export default function BoutonsPartage({ url = window.location.href, texte = document.title }) {
  return (
    <div className="boutons-partage" role="group" aria-label="Partager cette page">
      <span>Partager :</span>
      {reseauxPartage.map((r) => (
        <a
          key={r.id}
          className={`partage ${r.id}`}
          href={r.url(url, texte)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Partager sur ${r.nom} (nouvelle fenêtre)`}
        >
          {r.nom}
        </a>
      ))}
    </div>
  )
}
