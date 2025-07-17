import React from 'react';

const LegalContent = () => {
  return (
    <div className="p-6 max-h-[80vh] overflow-y-auto font-body text-sm text-gray-700">
      <h2 className="text-2xl font-title font-bold mb-4 text-sport-orange">Mentions légales</h2>

      <p className="mb-4">
        Conformément aux dispositions des articles 6-III et 19 de la Loi n°2004-575 du 21 juin 2004 pour la
        Confiance dans l’économie numérique, dite L.C.E.N., il est porté à la connaissance des utilisateurs et
        visiteurs du site Sport Radar les présentes mentions légales.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-2">Éditeur du site</h3>
      <p className="mb-4">
        Le site <strong>Sport Radar</strong> est édité par :<br />
        Société Novasphere, SAS au capital de 100 000 €<br />
        Siège social : 123 rue du Sport, 75000 Paris<br />
        RCS Paris B 123 456 789<br />
        Email : contact@novasphere.fr<br />
        Téléphone : 01 23 45 67 89
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-2">Hébergement</h3>
      <p className="mb-4">
        Le site est hébergé par :<br />
        AWZ<br />
        Rue Eugène-Marziano 25, 1227 Les Acacias (GE), Suisse<br />
        Site web : www.awz.com
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-2">Responsable de la publication</h3>
      <p className="mb-4">
        Philippe Him – Directeur de la publication<br />
        Email : contact@sportradar.fr
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-2">Propriété intellectuelle</h3>
      <p className="mb-4">
        Le contenu du site (textes, images, vidéos, etc.) est protégé par les lois en vigueur sur la propriété
        intellectuelle. Toute reproduction, distribution ou utilisation sans autorisation écrite est interdite.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-2">Données personnelles</h3>
      <p className="mb-4">
        Aucune donnée personnelle n’est collectée à l’insu de l’utilisateur. Pour plus d’informations, veuillez
        consulter notre <strong>politique de confidentialité</strong>.
      </p>

      <h3 className="text-lg font-semibold mt-6 mb-2">Cookies</h3>
      <p>
        Ce site utilise des cookies pour améliorer l’expérience utilisateur. En naviguant sur ce site, vous
        acceptez leur utilisation.
      </p>
    </div>
  );
};

export default LegalContent;
