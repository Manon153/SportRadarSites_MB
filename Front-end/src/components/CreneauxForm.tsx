import React, { useState, useEffect } from 'react';

export type Creneau = {
  jour: string;
  heureDebut: string;
  heureFin: string;
  duree: string;
  niveau: string;
  capaciteMax: number;
  nomCoach: string;
  prix: number;
};

type Props = {
  onAddCreneau: (creneau: Creneau) => void;
};

const niveaux = ['Débutant', 'Intermédiaire', 'Avancé'];

const CreneauxForm: React.FC<Props> = ({ onAddCreneau }) => {
  const [form, setForm] = useState({
    jour: '',
    heureDebut: '',
    heureFin: '',
    duree: '',
    niveau: '',
    capaciteMax: '',
    nomCoach: '',
    prix: 0,
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [durationInMinutes, setDurationInMinutes] = useState<number | null>(null);

  useEffect(() => {
    if (form.heureDebut && form.heureFin) {
      const start = new Date(`1970-01-01T${form.heureDebut}`);
      const end = new Date(`1970-01-01T${form.heureFin}`);
      const diff = (end.getTime() - start.getTime()) / 60000;

      if (diff > 0) {
        setDurationInMinutes(diff);
        const h = Math.floor(diff / 60);
        const m = diff % 60;
        setForm(f => ({ ...f, duree: h ? `${h}h${m ? m : ''}` : `${m}min` }));
      } else {
        setForm(f => ({ ...f, duree: '' }));
        setDurationInMinutes(null);
      }
    }
  }, [form.heureDebut, form.heureFin]);

  useEffect(() => {
    if (form.heureDebut && form.duree.match(/^\d{1,2}h\d{0,2}$/)) {
      const [h, m = '0'] = form.duree.split('h');
      const start = new Date(`1970-01-01T${form.heureDebut}`);
      const end = new Date(start.getTime() + (+h * 60 + +m) * 60000);
      const hours = end.getHours().toString().padStart(2, '0');
      const minutes = end.getMinutes().toString().padStart(2, '0');
      setForm(f => ({ ...f, heureFin: `${hours}:${minutes}` }));
    }
  }, [form.duree]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(f => ({
      ...f,
      [name]:
        name === 'capaciteMax' || name === 'prix' ? parseFloat(value) : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.jour || !form.heureDebut || !form.heureFin || !form.niveau || !form.nomCoach) {
      return setError("Tous les champs doivent être remplis.");
    }

    const start = new Date(`1970-01-01T${form.heureDebut}`);
    const end = new Date(`1970-01-01T${form.heureFin}`);
    const durationInHours = (end.getTime() - start.getTime()) / 3600000;

    if (durationInHours <= 0 || durationInHours > 8) {
      return setError("La durée du créneau doit être comprise entre 0 et 8 heures.");
    }

    onAddCreneau({ ...form });
    setForm({
      jour: '',
      heureDebut: '',
      heureFin: '',
      duree: '',
      niveau: '',
      capaciteMax: 1,
      nomCoach: '',
      prix: 0,
    });
    setDurationInMinutes(null);
    setSuccess("Créneau ajouté avec succès ✅");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="text-red-600 font-medium">{error}</p>}
      {success && <p className="text-green-600 font-medium">{success}</p>}

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Date</label>
          <input
            name="jour"
            type="date"
            value={form.jour}
            onChange={handleChange}
            className="border px-3 py-2 rounded-lg w-full text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Prix</label>
          <div className="relative">
            <input
              name="prix"
              type="number"
              min="0"
              step="0.5"
              value={form.prix}
              onChange={handleChange}
              className="border px-3 py-2 rounded-lg w-full pr-8 text-sm"
              placeholder="Prix"
            />
            <span className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500 font-semibold">€</span>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Heure de début</label>
          <input
            name="heureDebut"
            type="time"
            value={form.heureDebut}
            onChange={handleChange}
            className="border px-3 py-2 rounded-lg w-full text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Heure de fin</label>
          <input
            name="heureFin"
            type="time"
            value={form.heureFin}
            onChange={handleChange}
            className="border px-3 py-2 rounded-lg w-full text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Durée estimée</label>
          <input
            name="duree"
            type="text"
            placeholder="Durée (ex: 1h30)"
            value={form.duree}
            onChange={handleChange}
            className="border px-3 py-2 rounded-lg w-full text-sm"
          />
          {durationInMinutes !== null && (
            <p className="text-xs text-gray-500 mt-1">
              Durée : {durationInMinutes < 60
                ? `${durationInMinutes} minutes`
                : `${Math.floor(durationInMinutes / 60)}h${durationInMinutes % 60 || ''}`}
            </p>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <input
          name="nomCoach"
          type="text"
          placeholder="Nom du coach"
          value={form.nomCoach}
          onChange={handleChange}
          className="border px-3 py-2 rounded-lg  text-sm"
        />
        <select
          name="niveau"
          value={form.niveau}
          onChange={handleChange}
          className="border px-3 py-2 rounded-lg text-sm"
        >
          <option value="">Niveau</option>
          {niveaux.map(n => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
        <input
          name="capaciteMax"
          type="number"
          min={1}
          max={100}
          value={form.capaciteMax}
          onChange={handleChange}
          className="border px-3 py-2 rounded-lg text-sm"
          placeholder="Capacité maximale"
        />
      </div>

      <button
        type="submit"
        className="bg-green-600 text-white font-semibold px-6 py-2 rounded-lg hover:bg-green-700"
      >
        Ajouter ce créneau
      </button>
    </form>
  );
};

export default CreneauxForm;
