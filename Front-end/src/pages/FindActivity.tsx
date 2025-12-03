// src/pages/FindActivity.tsx
import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import activities from '../data/activities.json';
import ActivityCard from '../components/ActivityCard';
import type { Activity } from '../components/ActivityCard';

// Récupère la ville dans une adresse (Paris, Lyon, Marseille)
const extractCity = (location: string): string => {
  const match = location.match(/\b(Paris|Lyon|Marseille)\b/i);
  return match ? match[1] : '';
};

// Récupère le numéro d'arrondissement : "8ème" -> "8"
const extractArrondissement = (location: string): string | null => {
  const match = location.match(/(\d+)ème/);
  return match ? match[1] : null;
};

export default function FindActivity() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedArrondissement, setSelectedArrondissement] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const categories = [
    'Fitness',
    'Yoga',
    'Sport Zen',
    'Aqua',
    'Danse',
    'Arts Martiaux',
    'Running',
  ];

  // Villes gérées
  const cities = ['Paris', 'Lyon', 'Marseille'];

  // Liste des arrondissements présents dans ton JSON (1,2,3,...) triés
  const arrondissementOptions = Array.from(
    new Set(
      (activities as Activity[])
        .map((a) => extractArrondissement(a.location))
        .filter((a): a is string => a !== null)
    )
  ).sort((a, b) => Number(a) - Number(b));

  const timeSlots = [
    'Tôt le matin',
    'Matin',
    'Déjeuner',
    'Après-midi',
    'Soirée',
    'Weekend',
  ];

  const computeActivityScore = (activity: Activity): number => {
    const noteScore = activity.rating / 5;
    const fillRate =
      (activity.totalSpots - activity.spots) / activity.totalSpots;
    return 0.7 * noteScore + 0.3 * fillRate;
  };

  const filteredActivities = (activities as Activity[]).filter(
    (activity: Activity) => {
      const city = extractCity(activity.location);
      const arrondissement = extractArrondissement(activity.location);

      const matchesSearch = activity.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === '' || activity.category === selectedCategory;

      const matchesCity =
        selectedCity === '' ||
        (city && city.toLowerCase() === selectedCity.toLowerCase());

      const matchesArrondissement =
        selectedArrondissement === '' ||
        (arrondissement && arrondissement === selectedArrondissement);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesCity &&
        matchesArrondissement
      );
    }
  );

  const hybridSortedActivities = (activities as Activity[])
    .slice()
    .sort((a, b) => computeActivityScore(b) - computeActivityScore(a));

  const displayedActivities =
    searchTerm || selectedCategory || selectedCity || selectedArrondissement || selectedTime
      ? filteredActivities
      : hybridSortedActivities;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Trouvez votre activité parfaite
          </h1>
          <p className="text-xl text-gray-600">
            Explorez plus de 200 activités sportives près de chez vous
          </p>
        </div>
      </div>

      {/* FILTRES */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {/* Recherche */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher une activité..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            {/* Catégorie */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="">Toutes les catégories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            {/* Ville */}
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="">Toutes les villes</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>

            {/* Arrondissement */}
            <select
              value={selectedArrondissement}
              onChange={(e) => setSelectedArrondissement(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="">Tous les arrondissements</option>
              {arrondissementOptions.map((num) => (
                <option key={num} value={num}>
                  {num}ème
                </option>
              ))}
            </select>

            {/* Créneaux (pas encore appliqué dans le filtre logique) */}
            <select
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="">Tous les créneaux</option>
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* AFFICHAGE DES ACTIVITÉS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <p className="text-gray-600">
            {displayedActivities.length} activité
            {displayedActivities.length > 1 ? 's' : ''} trouvée
            {displayedActivities.length > 1 ? 's' : ''}
          </p>

          <button className="flex items-center space-x-2 text-gray-600 hover:text-orange-600 transition-colors">
            <Filter className="w-4 h-4" />
            <span>Plus de filtres</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {displayedActivities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      </div>
    </div>
  );
}
