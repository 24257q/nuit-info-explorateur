// Mentions légales, politique de confidentialité et registre des traitements.
// Tout le contenu vient de config.js : ne rien écrire « en dur » ici.
import { editeur, hebergeur, servicesTiers, site, traitements, dureeChoixJours } from './config'
import { retirerTousLesChoix } from './consentement'

export function MentionsLegales() {
  return (
    <article className="page-legale">
      <h1>Mentions légales</h1>
      <p className="maj">Dernière mise à jour : {site.dateMiseAJour}</p>

      <h2>Éditeur du site</h2>
      <p>
        <strong>{editeur.nom}</strong>
        <br />
        {editeur.nature}
        <br />
        Adresse : {editeur.adresse}
        <br />
        Contact : <a href={`mailto:${editeur.email}`}>{editeur.email}</a>
      </p>
      <p>Directeur ou directrice de la publication : {editeur.directeurPublication}</p>

      <h2>Hébergeur</h2>
      <p>
        {hebergeur.nom}
        <br />
        {hebergeur.adresse}
        <br />
        <a href={hebergeur.site}>{hebergeur.site}</a>
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les textes et le code de ce site ont été réalisés par l'équipe éditrice pendant la Nuit de l'Info 2026. Les
        marques et contenus de tiers éventuellement cités restent la propriété de leurs auteurs.
      </p>

      <h2>Données personnelles</h2>
      <p>
        Voir notre <a href="#/confidentialite">politique de confidentialité</a>.
      </p>
      <p className="base-legale">Article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN).</p>
    </article>
  )
}

export function PolitiqueConfidentialite() {
  const exemptes = servicesTiers.filter((s) => !s.consentement)
  const surClic = servicesTiers.filter((s) => s.consentement)
  return (
    <article className="page-legale">
      <h1>Politique de confidentialité</h1>
      <p className="maj">Dernière mise à jour : {site.dateMiseAJour}</p>

      <p className="resume">
        <strong>En bref :</strong> ce site ne dépose <strong>aucun cookie publicitaire ni traceur</strong> qui
        nécessiterait votre accord. Nous comptons les visites de façon anonyme. Les contenus externes (vidéos, cartes…)
        ne se chargent que si vous cliquez dessus.
      </p>

      <h2>Responsable du traitement</h2>
      <p>
        {editeur.nom}, {editeur.adresse}. Contact : <a href={`mailto:${editeur.email}`}>{editeur.email}</a>
      </p>

      <h2>Ce que nous traitons, pourquoi et combien de temps</h2>
      <div className="tableau-defilant">
        <table>
          <thead>
            <tr>
              <th scope="col">Traitement</th>
              <th scope="col">Données</th>
              <th scope="col">Finalité</th>
              <th scope="col">Base légale</th>
              <th scope="col">Durée de conservation</th>
            </tr>
          </thead>
          <tbody>
            {traitements.map((t) => (
              <tr key={t.nom}>
                <td>{t.nom}</td>
                <td>{t.donnees}</td>
                <td>{t.finalite}</td>
                <td>{t.baseLegale}</td>
                <td>{t.duree}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Services tiers et sous-traitants</h2>
      <p>Voici la liste complète des services extérieurs que ce site contacte :</p>
      <ul>
        {servicesTiers.map((s) => (
          <li key={s.id}>
            <strong>{s.nom}</strong> ({s.societe}, {s.pays}) : {s.role}. Données : {s.donnees}.{' '}
            {s.consentement ? 'Chargé uniquement après votre clic.' : 'Sans consentement : ' + s.justification}
          </li>
        ))}
      </ul>

      <h2>Cookies et traceurs</h2>
      <p>
        Aucun traceur soumis à consentement n'est chargé sans votre accord. Services exemptés de consentement :{' '}
        {exemptes.map((s) => s.nom).join(', ')}, pour les raisons indiquées ci-dessus.
        {surClic.length > 0 &&
          ` Services chargés uniquement après votre clic : ${surClic.map((s) => s.nom).join(', ')}.`}{' '}
        Lorsque vous choisissez d'afficher un contenu externe, ce choix est mémorisé dans
        votre navigateur pendant {dureeChoixJours} jours. Vous pouvez le retirer à tout moment :
      </p>
      <button type="button" className="bouton" onClick={retirerTousLesChoix}>
        Retirer tous mes choix
      </button>

      <h2>Partage sur les réseaux sociaux</h2>
      <p>
        Nos boutons de partage sont de simples liens : aucun script de réseau social n'est chargé sur nos pages. Le
        réseau social ne reçoit une information que si vous cliquez sur le bouton, et c'est alors sa propre politique de
        confidentialité qui s'applique.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation et d'opposition sur vos données
        (RGPD, articles 15 à 21). Écrivez-nous à <a href={`mailto:${editeur.email}`}>{editeur.email}</a> ; nous
        répondons sous un mois. Comme les statistiques sont anonymes, nous ne pouvons généralement pas retrouver une
        visite précise. Vous pouvez aussi adresser une réclamation à la CNIL :{' '}
        <a href="https://www.cnil.fr/fr/plaintes">cnil.fr/fr/plaintes</a>.
      </p>
      <p className="base-legale">
        Références : RGPD art. 5, 6, 13, 25 et 30 ; loi Informatique et Libertés art. 82.
      </p>
    </article>
  )
}

export function RegistreTraitements() {
  return (
    <article className="page-legale registre">
      <h1>Registre des traitements</h1>
      <p>
        Responsable : {editeur.nom}. Contact : {editeur.email}. Mis à jour le {site.dateMiseAJour}.
      </p>
      {traitements.map((t) => (
        <section key={t.nom} className="fiche">
          <h2>{t.nom}</h2>
          <dl>
            <dt>Finalité</dt>
            <dd>{t.finalite}</dd>
            <dt>Base légale</dt>
            <dd>{t.baseLegale}</dd>
            <dt>Personnes concernées</dt>
            <dd>{t.personnes}</dd>
            <dt>Données</dt>
            <dd>{t.donnees}</dd>
            <dt>Destinataires</dt>
            <dd>{t.destinataires}</dd>
            <dt>Transfert hors UE</dt>
            <dd>{t.transfertHorsUE}</dd>
            <dt>Durée de conservation</dt>
            <dd>{t.duree}</dd>
            <dt>Sécurité</dt>
            <dd>{t.securite}</dd>
          </dl>
        </section>
      ))}
    </article>
  )
}
