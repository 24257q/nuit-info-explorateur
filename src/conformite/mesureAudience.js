// Mesure d'audience exemptée de consentement, via Umami Cloud (sans cookie).
// 1. Créer un compte gratuit sur https://cloud.umami.is
// 2. Ajouter le site, copier son « Website ID » dans ID_SITE_UMAMI ci-dessous.
// 3. Dans Umami : Settings > Websites > Share URL pour obtenir le lien public
//    en lecture des statistiques (à mettre dans le PDF pour le jury).
const ID_SITE_UMAMI = '' // À COMPLÉTER

export function demarrerMesureAudience() {
  if (!ID_SITE_UMAMI || document.getElementById('umami')) return
  const s = document.createElement('script')
  s.id = 'umami'
  s.defer = true
  s.src = 'https://cloud.umami.is/script.js'
  s.dataset.websiteId = ID_SITE_UMAMI
  // On compte nous-mêmes les changements de page (voir compterPageVue).
  s.dataset.autoTrack = 'false'
  s.onload = () => compterPageVue()
  document.head.appendChild(s)
}

// À appeler à chaque changement de page de l'application React.
export function compterPageVue() {
  if (!window.umami) return
  window.umami.track((props) => ({ ...props, url: window.location.pathname + window.location.hash }))
}
