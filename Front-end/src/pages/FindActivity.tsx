import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import activities from '../data/activities.json';
import ActivityCard from '../components/ActivityCard';
import type { Activity } from '../components/ActivityCard';

export default function FindActivity() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const categories = ['Fitness', 'Yoga', 'Sport Zen', 'Aqua', 'Danse', 'Arts Martiaux', 'Running'];
  const locations = ['Paris', 'Lyon', 'Marseille', 'Toulouse', 'Nice', 'Nantes'];
  const timeSlots = ['Tôt le matin', 'Matin', 'Déjeuner', 'Après-midi', 'Soirée', 'Weekend'];

  const computeActivityScore = (activity: Activity): number => {
    const noteScore = activity.rating / 5;
    const fillRate = (activity.totalSpots - activity.spots) / activity.totalSpots;
    return 0.7 * noteScore + 0.3 * fillRate;
  };

  const filteredActivities = activities.filter((activity: Activity) => {
    return (
      activity.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedCategory === '' || activity.category === selectedCategory) &&
      (selectedLocation === '' || activity.location.includes(selectedLocation))
    );
  });

  const hybridSortedActivities = activities
    .slice()
    .sort((a, b) => computeActivityScore(b) - computeActivityScore(a));

  const displayedActivities =
    searchTerm || selectedCategory || selectedLocation || selectedTime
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

      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="">Toutes les catégories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="">Toutes les villes</option>
              {locations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>

            <select
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="">Tous les créneaux</option>
              {timeSlots.map(slot => (
                <option key={slot} value={slot}>{slot}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <p className="text-gray-600">
            {displayedActivities.length} activité{displayedActivities.length > 1 ? 's' : ''} trouvée{displayedActivities.length > 1 ? 's' : ''}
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
