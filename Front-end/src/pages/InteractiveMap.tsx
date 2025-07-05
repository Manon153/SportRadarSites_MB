import React, { useState } from 'react';
import { MapPin, Search, Filter, Navigation, Clock, Star, Users } from 'lucide-react';

export default function InteractiveMap() {
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const categories = ['Fitness', 'Yoga', 'Sport Zen', 'Aqua', 'Danse', 'Arts Martiaux'];

  const activities = [
    {
      id: 1,
      title: 'Yoga Vinyasa Flow',
      category: 'Sport Zen',
      location: 'Studio Om - Paris 3ème',
      address: '15 rue de la Paix, 75003 Paris',
      coordinates: { lat: 48.8566, lng: 2.3522 },
      time: '18h30 - 19h30',
      instructor: 'Marie Dubois',
      rating: 4.8,
      price: 25,
      spots: 8,
      totalSpots: 15
    },
    {
      id: 2,
      title: 'CrossFit Intense',
      category: 'Fitness',
      location: 'FitBox - Paris 11ème',
      address: '42 avenue de la République, 75011 Paris',
      coordinates: { lat: 48.8632, lng: 2.3806 },
      time: '19h00 - 20h00',
      instructor: 'Thomas Martin',
      rating: 4.9,
      price: 35,
      spots: 3,
      totalSpots: 12
    },
    {
      id: 3,
      title: 'Aqua Zumba',
      category: 'Aqua',
      location: 'Piscine Keller - Paris 15ème',
      address: '14 rue de l\'Ingénieur Robert Keller, 75015 Paris',
      coordinates: { lat: 48.8419, lng: 2.2988 },
      time: '20h00 - 21h00',
      instructor: 'Sofia Rodriguez',
      rating: 4.7,
      price: 28,
      spots: 12,
      totalSpots: 20
    }
  ];

  const filteredActivities = activities.filter(activity => {
    return (
      activity.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedCategory === '' || activity.category === selectedCategory)
    );
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Carte interactive des activités
          </h1>
          <p className="text-xl text-gray-600">
            Découvrez toutes les activités sportives autour de vous
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row h-screen">
        {/* Sidebar */}
        <div className="lg:w-1/3 bg-white shadow-lg z-10">
          {/* Search and Filters */}
          <div className="p-6 border-b border-gray-200">
            <div className="space-y-4">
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
              <button className="w-full bg-gradient-to-r from-amber-400 to-orange-500 text-white py-3 rounded-lg font-semibold hover:from-amber-500 hover:to-orange-600 transition-all duration-200 flex items-center justify-center space-x-2">
                <Navigation className="w-4 h-4" />
                <span>Me localiser</span>
              </button>
            </div>
          </div>

          {/* Activities List */}
          <div className="overflow-y-auto h-full">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {filteredActivities.length} activité{filteredActivities.length > 1 ? 's' : ''} trouvée{filteredActivities.length > 1 ? 's' : ''}
              </h3>
              <div className="space-y-4">
                {filteredActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 hover:shadow-md ${
                      selectedActivity?.id === activity.id
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-200 hover:border-orange-300'
                    }`}
                    onClick={() => setSelectedActivity(activity)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-gray-900">{activity.title}</h4>
                      <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">
                        {activity.category}
                      </span>
                    </div>
                    
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span>{activity.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>{activity.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4" />
                        <span>{activity.spots} places restantes</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium">{activity.rating}</span>
                      </div>
                      <span className="font-bold text-orange-600">{activity.price}€</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="lg:w-2/3 relative">
          <div className="w-full h-full bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
            {/* Placeholder for actual map */}
            <div className="text-center p-8">
              <MapPin className="w-16 h-16 text-orange-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Carte Interactive</h3>
              <p className="text-gray-600 mb-6">
                La carte interactive sera intégrée ici avec les marqueurs des activités.
                Cliquez sur une activité dans la liste pour la voir sur la carte.
              </p>
              {selectedActivity && (
                <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm mx-auto">
                  <h4 className="font-bold text-lg mb-2">{selectedActivity.title}</h4>
                  <p className="text-gray-600 mb-2">{selectedActivity.address}</p>
                  <p className="text-sm text-gray-500 mb-4">{selectedActivity.time}</p>
                  <button className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-6 py-2 rounded-lg font-semibold hover:from-amber-500 hover:to-orange-600 transition-all duration-200">
                    Réserver
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Map Controls */}
          <div className="absolute top-4 right-4 space-y-2">
            <button className="bg-white p-3 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <Filter className="w-5 h-5 text-gray-600" />
            </button>
            <button className="bg-white p-3 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <Navigation className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}