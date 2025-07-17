// src/pages/userspace/CompanySpace.tsx

import React from 'react';

function CompanySpace() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-900">Espace entreprise</h2>

      <section className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">Informations entreprise</h3>
        <p className="text-gray-700 mb-2"><strong>Nom de l'entreprise :</strong> ActivePro Sport</p>
        <p className="text-gray-700 mb-2"><strong>Responsable :</strong> Jean Dupuis</p>
        <p className="text-gray-700 mb-2"><strong>Email :</strong> contact@activepro.fr</p>
        <p className="text-gray-700"><strong>Téléphone :</strong> 01 23 45 67 89</p>
      </section>

      <section className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">Vos activités proposées</h3>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Yoga en entreprise – Lundi à 12h00</li>
          <li>Cross Training – Mercredi à 18h00</li>
          <li>Pilates seniors – Vendredi à 10h00</li>
        </ul>
      </section>

      <section className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">Statistiques</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">125</p>
            <p className="text-sm text-gray-500">Participants inscrits</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-orange-500">4.7</p>
            <p className="text-sm text-gray-500">Note moyenne</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">8</p>
            <p className="text-sm text-gray-500">Activités actives</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-700">3</p>
            <p className="text-sm text-gray-500">Créneaux à venir</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CompanySpace;
