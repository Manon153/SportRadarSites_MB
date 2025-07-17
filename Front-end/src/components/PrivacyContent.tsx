import React from 'react';

const ConfidentialityContent = () => (
  <div className="p-6 max-h-[75vh] overflow-y-auto text-sm text-gray-800 space-y-4">
    <h2 className="text-2xl font-bold text-sport-orange mb-4">Politique de confidentialité</h2>

    <p>
      Le site Sport Radar s’engage à protéger la confidentialité de ses utilisateurs. Cette politique explique comment nous collectons, utilisons et protégeons vos données personnelles.
    </p>

    <h3 className="text-lg font-semibold mt-4">1. Données collectées</h3>
    <ul className="list-disc ml-5 space-y-1">
      <li>Nom, prénom, adresse e-mail (via le formulaire d'inscription ou la newsletter).</li>
      <li>Préférences sportives, lieu de résidence (si fournis).</li>
      <li>Données techniques : adresse IP, navigateur, système d’exploitation.</li>
    </ul>

    <h3 className="text-lg font-semibold mt-4">2. Finalité de la collecte</h3>
    <p>Nous utilisons vos données pour :</p>
    <ul className="list-disc ml-5 space-y-1">
      <li>Vous proposer des activités sportives adaptées à votre profil.</li>
      <li>Envoyer des newsletters ou communications si vous y avez consenti.</li>
      <li>Améliorer le fonctionnement de notre plateforme.</li>
    </ul>

    <h3 className="text-lg font-semibold mt-4">3. Partage des données</h3>
    <p>Vos données ne sont jamais revendues. Elles peuvent être partagées avec :</p>
    <ul className="list-disc ml-5 space-y-1">
      <li>Des prestataires techniques (hébergement, emailing) dans le cadre strict de notre activité.</li>
      <li>Les partenaires ou clubs sportifs uniquement si vous donnez votre accord.</li>
    </ul>

    <h3 className="text-lg font-semibold mt-4">4. Durée de conservation</h3>
    <p>
      Vos données sont conservées pendant la durée nécessaire à la finalité de leur traitement, puis supprimées ou anonymisées.
    </p>

    <h3 className="text-lg font-semibold mt-4">5. Vos droits</h3>
    <p>Conformément au RGPD, vous pouvez :</p>
    <ul className="list-disc ml-5 space-y-1">
      <li>Accéder à vos données.</li>
      <li>Les rectifier ou demander leur suppression.</li>
      <li>Vous opposer à leur traitement ou retirer votre consentement à tout moment.</li>
    </ul>
    <p>
      Pour exercer vos droits, contactez-nous à : <span className="text-sport-orange">contact@sportradar.fr</span>
    </p>

    <h3 className="text-lg font-semibold mt-4">6. Sécurité</h3>
    <p>
      Vos données sont hébergées sur des serveurs sécurisés en Europe et protégées par des mesures techniques et organisationnelles strictes.
    </p>

    <p className="text-xs text-gray-500 italic mt-6">
      Dernière mise à jour : juillet 2025
    </p>
  </div>
);

export default ConfidentialityContent;
