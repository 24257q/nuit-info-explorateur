// =====================================================================
//  SOURCE UNIQUE DE VÉRITÉ — conformité RGPD / LCEN / traceurs
// ---------------------------------------------------------------------
//  Les mentions légales, la politique de confidentialité et le registre
//  des traitements sont TOUS générés à partir de ce fichier.
//  Règle d'or : si le site change (nouveau service, nouveau formulaire,
//  nouvelle police…), on met à jour CE fichier, et tous les documents
//  restent vrais en même temps.
//
//  Les valeurs marquées « À COMPLÉTER » doivent être remplacées par
//  l'équipe avant la mise en ligne.
// =====================================================================

export const site = {
  nom: 'À COMPLÉTER : nom du site (sujet national)',
  url: 'https://24257q.github.io/nuit-info-explorateur/',
  dateMiseAJour: '4 décembre 2026',
}

// LCEN art. 6 : identité de l'éditeur
export const editeur = {
  nom: 'À COMPLÉTER : nom de l’équipe Nuit de l’Info',
  nature:
    "Équipe d'étudiants de l'Institut Supérieur du Numérique (SupNum), Nouakchott, Mauritanie, participant à la Nuit de l'Info 2026. Site non commercial.",
  adresse: 'SupNum, Nouakchott, Mauritanie',
  email: 'À COMPLÉTER : adresse e-mail de contact de l’équipe',
  directeurPublication: 'À COMPLÉTER : prénom et nom du responsable',
}

// LCEN art. 6 : identité de l'hébergeur
export const hebergeur = {
  nom: 'GitHub, Inc. (service GitHub Pages)',
  adresse: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis',
  site: 'https://github.com',
  // GitHub enregistre l'adresse IP des visiteurs dans ses journaux techniques
  // pour la sécurité du service : c'est un sous-traitant à déclarer.
}

// ---------------------------------------------------------------------
//  Services tiers effectivement chargés par le site.
//  Chaque entrée apparaît automatiquement dans la politique et le registre.
//  consentement: false  => exempté (justification obligatoire)
//  consentement: true   => chargé SEULEMENT après un clic de l'utilisateur
// ---------------------------------------------------------------------
export const servicesTiers = [
  {
    id: 'hebergement',
    nom: 'GitHub Pages',
    societe: 'GitHub, Inc. (filiale de Microsoft)',
    pays: 'États-Unis (transfert encadré par le Data Privacy Framework UE–États-Unis)',
    role: 'Hébergement et diffusion des pages du site',
    donnees: 'Adresse IP, date et heure, page demandée, navigateur (journaux techniques)',
    consentement: false,
    justification:
      "Strictement nécessaire pour afficher le site : sans hébergeur, pas de site. Pas de traceur déposé sur le terminal.",
  },
  {
    id: 'audience',
    nom: 'Umami Cloud',
    societe: 'Umami Software, Inc.',
    pays: 'À COMPLÉTER : vérifier la région d’hébergement choisie à la création du compte Umami',
    role: "Mesure d'audience (pages vues, provenance, type d'appareil)",
    donnees:
      "Page visitée, site de provenance, pays (déduit de l'IP puis IP non conservée), type de navigateur, d'appareil et de système",
    consentement: false,
    justification:
      "Aucun cookie ni stockage local. L'adresse IP n'est pas conservée ; l'identifiant de visite est un hachage renouvelé chaque jour, qui ne permet ni de suivre une personne d'un jour à l'autre ni d'un site à l'autre. Usage limité à des statistiques anonymes pour l'éditeur seul (conditions d'exemption de la CNIL, loi Informatique et Libertés art. 82).",
  },
  {
    id: 'youtube',
    nom: 'YouTube (mode confidentialité renforcée, youtube-nocookie.com)',
    societe: 'Google Ireland Ltd / Google LLC',
    pays: 'Irlande et États-Unis (Data Privacy Framework UE–États-Unis)',
    role: 'Lecture de vidéos intégrées',
    donnees: 'Adresse IP, navigateur ; traceurs YouTube possibles pendant la lecture',
    consentement: true,
    justification:
      "Non exempté : la vidéo ne se charge qu'après un clic sur « Afficher cette fois » ou « Toujours afficher YouTube ». Ne pas cliquer vaut refus.",
  },
]

// Boutons de partage : simples liens, AUCUN script de réseau social chargé.
// Le réseau social ne reçoit rien tant que l'utilisateur ne clique pas.
export const reseauxPartage = [
  { id: 'linkedin', nom: 'LinkedIn', url: (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(u)}` },
  { id: 'x', nom: 'X (Twitter)', url: (u, t) => `https://x.com/intent/post?url=${encodeURIComponent(u)}&text=${encodeURIComponent(t)}` },
  { id: 'facebook', nom: 'Facebook', url: (u) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(u)}` },
  { id: 'whatsapp', nom: 'WhatsApp', url: (u, t) => `https://wa.me/?text=${encodeURIComponent(`${t} ${u}`)}` },
]

// ---------------------------------------------------------------------
//  Registre des traitements (RGPD art. 30).
//  Ajouter une entrée pour CHAQUE formulaire, compte utilisateur, etc.
// ---------------------------------------------------------------------
export const traitements = [
  {
    nom: "Mesure d'audience du site",
    finalite: "Connaître la fréquentation des pages pour améliorer le site",
    baseLegale: 'Intérêt légitime de l’éditeur (RGPD art. 6.1.f)',
    personnes: 'Visiteurs du site',
    donnees: 'Page visitée, provenance, pays, type de navigateur et d’appareil (aucune IP conservée)',
    destinataires: "Membres de l'équipe ; sous-traitant : Umami Software, Inc.",
    transfertHorsUE: 'Selon la région d’hébergement Umami (voir servicesTiers)',
    duree: '25 mois maximum, puis suppression (recommandation CNIL pour les statistiques)',
    securite: 'Accès aux statistiques protégé par mot de passe ; lien public en lecture seule',
  },
  {
    nom: 'Journaux techniques de l’hébergement',
    finalite: 'Sécurité et bon fonctionnement du service d’hébergement',
    baseLegale: 'Intérêt légitime (RGPD art. 6.1.f)',
    personnes: 'Visiteurs du site',
    donnees: 'Adresse IP, date et heure, page demandée, navigateur',
    destinataires: 'Sous-traitant : GitHub, Inc.',
    transfertHorsUE: 'États-Unis (Data Privacy Framework UE–États-Unis)',
    duree: 'Selon la politique de GitHub (aucun accès de l’équipe à ces journaux)',
    securite: 'Gérée par GitHub',
  },
  {
    nom: 'Mémorisation des préférences de l’utilisateur',
    finalite: 'Se souvenir des contenus externes que l’utilisateur a choisi d’afficher',
    baseLegale: 'Consentement (clic explicite de l’utilisateur, RGPD art. 6.1.a)',
    personnes: 'Visiteurs qui activent un contenu externe',
    donnees: 'Liste des contenus externes autorisés (aucune donnée personnelle), stockée dans le navigateur',
    destinataires: 'Personne : reste dans le navigateur du visiteur',
    transfertHorsUE: 'Aucun',
    duree: '6 mois, ou jusqu’à ce que l’utilisateur retire son choix',
    securite: 'Données locales, jamais envoyées au serveur',
  },
]

// Durée de conservation des choix de l'utilisateur (en jours)
export const dureeChoixJours = 180
