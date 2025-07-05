import React, { useState } from 'react';

type Props = {
  setIsModalOpen: (value: boolean) => void;
};

const RegistrationForm = ({ setIsModalOpen }: Props) => {
  const [role, setRole] = useState('particulier');
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    age: '',
    adresse: '',
    codePostal: '',
    ville: '',
    mail: '',
    telephone: '',
    password: '',
    abonnement: '',
    typeSport: '',
    entrepriseNom: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const passwordChecks = {
    length: formData.password.length >= 8,
    upper: /[A-Z]/.test(formData.password),
    lower: /[a-z]/.test(formData.password),
    digit: /\d/.test(formData.password),
    special: /[\W_]/.test(formData.password),
  };

  const isPasswordValid = Object.values(passwordChecks).every(Boolean);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Vérification que l’âge est bien un entier si l’utilisateur est un particulier
    if (role === 'particulier' && formData.age && !/^\d+$/.test(formData.age)) {
      alert("Veuillez entrer un âge valide (nombre entier uniquement).");
      return;
  }

    try {
      const payload = { ...formData };
      delete payload.abonnement;

      const response = await fetch('https://ton-backend.com/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error('Erreur lors de l’inscription');
      const data = await response.json();
      console.log('Inscription réussie :', data);
      setIsModalOpen(false);
    } catch (error) {
      console.error('Erreur:', error);
      alert('Une erreur est survenue pendant l’inscription.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-lg text-sm">
      <h2 className="text-xl font-bold mb-4 text-center">Créer un compte</h2>

      {/* Rôle */}
      <div className="mb-3">
        <select
          name="role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded"
        >
          <option value="particulier">Particulier</option>
          <option value="entreprise">Entreprise</option>
          <option value="coach">Fournisseur d’activité</option>
        </select>
      </div>

      {role === 'entreprise' && (
        <div className="mb-3">
          <input
            type="text"
            name="entrepriseNom"
            placeholder="Nom de l’entreprise"
            value={formData.entrepriseNom}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
            required
          />
        </div>
      )}

      {/* Identifiants de connexion */}
      <div className="mb-4 p-3 border-2 border-yellow-500 rounded-xl bg-yellow-50">
        <h3 className="text-base font-semibold mb-2 text-yellow-800">Identifiants de connexion</h3>
        <div className="mb-2">
          <input
            type="email"
            name="mail"
            placeholder="Adresse email"
            value={formData.mail}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
            required
          />
        </div>
        <div>
          <input
            type="password"
            name="password"
            placeholder="Mot de passe"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
            required
          />
        </div>
        {formData.password && (
          <ul className="mt-2 text-xs text-gray-700 space-y-1">
            <li className={passwordChecks.length ? 'text-green-600' : 'text-red-600'}>✔ 8 caractères minimum</li>
            <li className={passwordChecks.upper ? 'text-green-600' : 'text-red-600'}>✔ Une majuscule</li>
            <li className={passwordChecks.lower ? 'text-green-600' : 'text-red-600'}>✔ Une minuscule</li>
            <li className={passwordChecks.digit ? 'text-green-600' : 'text-red-600'}>✔ Un chiffre</li>
            <li className={passwordChecks.special ? 'text-green-600' : 'text-red-600'}>✔ Un caractère spécial</li>
          </ul>
        )}
      </div>

      {/* Nom / Prénom */}
      {role === 'coach' ? (
        <div className="mb-2 flex gap-2">
          <input
            type="text"
            name="nom"
            placeholder="Nom du contact"
            value={formData.nom}
            onChange={handleChange}
            className="w-1/2 p-2 border border-gray-300 rounded"
            required
          />
          <input
            type="text"
            name="prenom"
            placeholder="Prénom du contact"
            value={formData.prenom}
            onChange={handleChange}
            className="w-1/2 p-2 border border-gray-300 rounded"
            required
          />
        </div>
      ) : (
        <>
          <div className="mb-2">
            <input
              type="text"
              name="nom"
              placeholder="Nom"
              value={formData.nom}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
          <div className="mb-2">
            <input
              type="text"
              name="prenom"
              placeholder="Prénom"
              value={formData.prenom}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
        </>
      )}

      {role === 'coach' && (
        <div className="mb-2">
          <input
            type="text"
            name="age"
            placeholder="Nom de l'entité"
            value={formData.age}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>
      )}
      {role === 'particulier' && (
        <div className="mb-2">
          <input
            type="number"
            name="age"
            placeholder="Âge"
            value={formData.age}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>
      )}

      {/* Adresse */}
      <div className="mb-2">
        <input
          type="text"
          name="adresse"
          placeholder="Adresse"
          value={formData.adresse}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
      </div>

      <div className="mb-2 flex gap-2">
        <input
          type="text"
          name="codePostal"
          placeholder="Code postal"
          value={formData.codePostal}
          onChange={handleChange}
          className="w-1/2 p-2 border border-gray-300 rounded"
          required
        />
        <input
          type="text"
          name="ville"
          placeholder="Ville"
          value={formData.ville}
          onChange={handleChange}
          className="w-1/2 p-2 border border-gray-300 rounded"
          required
        />
      </div>

      <div className="mb-2">
        <input
          type="text"
          name="telephone"
          placeholder="Téléphone"
          value={formData.telephone}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
      </div>

{/*
      <div className="mb-2">
        <select
          name="abonnement"
          value={formData.abonnement}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded"
          required
        >
          <option value="">Type d’abonnement</option>
          <option value="1">Gratuit</option>
          <option value="2">Premium</option>
        </select>
      </div>
*/}
      {role === 'coach' && (
        <div className="mb-2">
          <input
            type="text"
            name="typeSport"
            placeholder="Type(s) d’activité(s) proposée(s)"
            value={formData.typeSport}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>
      )}

      <button
        type="submit"
        className="w-full mt-4 bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 rounded disabled:opacity-50"
        disabled={!isPasswordValid}
      >
        S'inscrire
      </button>
    </form>
  );
};

export default RegistrationForm;
