// src/components/ActivityForm.tsx
import React from 'react';

interface ActivityFormProps {
  formData: any;
  setFormData: (data: any) => void;
}

const ActivityForm: React.FC<ActivityFormProps> = ({ formData, setFormData }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nom de l'activité</label>
        <input
          type="text"
          name="nom"
          value={formData.nom || ''}
          onChange={handleChange}
          className="w-full border border-gray-300 px-3 py-2 rounded-lg"
          placeholder="Ex : Yoga en plein air"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
        <input
          type="text"
          name="categorie"
          value={formData.categorie || ''}
          onChange={handleChange}
          className="w-full border border-gray-300 px-3 py-2 rounded-lg"
          placeholder="Ex : Bien-être, Fitness..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          name="description"
          value={formData.description || ''}
          onChange={handleChange}
          rows={4}
          className="w-full border border-gray-300 px-3 py-2 rounded-lg"
          placeholder="Décrivez l'activité, les bienfaits, les modalités..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
          <input
            type="text"
            name="adresse"
            value={formData.adresse || ''}
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg"
            placeholder="123 rue du Sport"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Code postal</label>
          <input
            type="text"
            name="codePostal"
            value={formData.codePostal || ''}
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg"
            placeholder="75001"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Ville</label>
          <input
            type="text"
            name="ville"
            value={formData.ville || ''}
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg"
            placeholder="Paris"
          />
        </div>
      </div>
    </div>
  );
};

export default ActivityForm;
