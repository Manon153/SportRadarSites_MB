// src/pages/userspace/ProposeActivity.tsx
import React, { useState } from 'react';
import SectionHeader from '@/components/SectionHeader';
import CreneauxForm, { Creneau } from '@/components/CreneauxForm';

const formatDuration = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m > 0 ? `${m}min` : ''}`;
};

const ProposeActivity = () => {
  const [activityInfo, setActivityInfo] = useState({
    nom: '',
    categorie: '',
    description: '',
    adresse: '',
    codePostal: '',
    ville: '',
  });

  const [creneaux, setCreneaux] = useState<Creneau[]>([]);

  const ajouterCreneau = (newCreneau: Creneau) => {
    setCreneaux((prev) => [...prev, newCreneau]);
  };

  const supprimerCreneau = (indexToRemove: number) => {
    setCreneaux(prev => prev.filter((_, i) => i !== indexToRemove));
  };

  return (
    <section id="proposer" className="space-y-6">
      <SectionHeader
        title="Proposer une activité"
        subtitle="Partagez votre passion et rejoignez notre communauté de coachs"
        color="green"
      />

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nom de l'activité</label>
          <input
            type="text"
            className="w-full border border-gray-300 px-3 py-2 rounded-lg text-sm"
            value={activityInfo.nom}
            onChange={(e) => setActivityInfo({ ...activityInfo, nom: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
          <select
            className="w-full border border-gray-300 px-3 py-2 rounded-lg  text-sm"
            value={activityInfo.categorie}
            onChange={(e) => setActivityInfo({ ...activityInfo, categorie: e.target.value })}
          >
            <option value="">Sélectionnez une catégorie</option>
            <option value="Fitness">Fitness</option>
            <option value="Bien-être">Bien-être</option>
            <option value="Arts martiaux">Arts martiaux</option>
            <option value="Danse">Danse</option>
            <option value="Sports collectifs">Sports collectifs</option>
            <option value="Activités de plein air">Activités de plein air</option>
            <option value="Autre">Autre</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          className="w-full border border-gray-300 px-3 py-2 rounded-lg text-sm"
          rows={4}
          placeholder="Décrivez votre activité..."
          value={activityInfo.description}
          onChange={(e) => setActivityInfo({ ...activityInfo, description: e.target.value })}
        />
      </div>


      <div className="grid grid-cols-9 gap-4">
        <div className="col-span-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
          <input
            type="text"
            className="w-full border border-gray-300 px-3 py-2 rounded-lg text-sm"
            value={activityInfo.adresse}
            onChange={(e) => setActivityInfo({ ...activityInfo, adresse: e.target.value })}
          />
        </div>

        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Code postal</label>
          <input
            type="text"
            className="w-full border border-gray-300 px-3 py-2 rounded-lg text-sm"
            value={activityInfo.codePostal}
            onChange={(e) => setActivityInfo({ ...activityInfo, codePostal: e.target.value })}
          />
        </div>

        <div className="col-span-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">Ville</label>
          <input
            type="text"
            className="w-full border border-gray-300 px-3 py-2 rounded-lg text-sm"
            value={activityInfo.ville}
            onChange={(e) => setActivityInfo({ ...activityInfo, ville: e.target.value })}
          />
        </div>
      </div>


        {/* Composant Créneaux */}
        <CreneauxForm onAddCreneau={ajouterCreneau} />

        {/* Liste des créneaux ajoutés */}
        {creneaux.length > 0 && (
          <div className="pt-6 border-t mt-6 space-y-4">
            <h3 className="text-lg font-semibold text-gray-700">Créneaux ajoutés</h3>
            {creneaux.map((creneau, index) => (
              <div
                key={index}
                className="flex items-start justify-between bg-gray-50 p-4 rounded-lg border"
              >
                <div className="text-sm text-gray-700 space-y-1">
                  <p><strong>Date :</strong> {creneau.date}</p>
                  <p>
                    <strong>Heure :</strong> {creneau.heureDebut} → {creneau.heureFin} (
                    {formatDuration(creneau.duree)})
                  </p>
                  <p><strong>Coach :</strong> {creneau.coach}</p>
                  <p><strong>Niveau :</strong> {creneau.niveau}</p>
                  <p><strong>Capacité :</strong> {creneau.capacite} personnes</p>
                </div>
                <button
                  onClick={() => supprimerCreneau(index)}
                  className="text-red-600 hover:text-red-800 ml-4"
                  title="Supprimer ce créneau"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        )}
    </section>
  );
};

export default ProposeActivity;
