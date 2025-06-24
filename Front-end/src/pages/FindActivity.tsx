import React, { useState } from 'react';
import { Search, MapPin, Clock, Users, Star, Filter, Heart } from 'lucide-react';

export function FindActivity() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const categories = ['Fitness', 'Yoga', 'Sport Zen', 'Aqua', 'Danse', 'Arts Martiaux', 'Running'];
  const locations = ['Paris', 'Lyon', 'Marseille', 'Toulouse', 'Nice', 'Nantes'];
  const timeSlots = ['Tôt le matin', 'Matin', 'Déjeuner', 'Après-midi', 'Soirée', 'Weekend'];

  const activities = [
    {
      id: 1,
      title: 'Yoga Vinyasa Flow',
      category: 'Sport Zen',
      location: 'Studio Om - Paris 3ème',
      time: '18h30 - 19h30',
      instructor: 'Marie Dubois',
      rating: 4.8,
      price: 25,
      image: 'https://images.pexels.com/photos/3094230/pexels-photo-3094230.jpeg?auto=compress&cs=tinysrgb&w=400',
      spots: 8,
      totalSpots: 15,
      tags: ['Débutant', 'Relaxation', 'Flexibilité']
    },
    {
      id: 2,
      title: 'CrossFit Intense',
      category: 'Fitness',
      location: 'FitBox - Paris 11ème',
      time: '19h00 - 20h00',
      instructor: 'Thomas Martin',
      rating: 4.9,
      price: 35,
      image: 'https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg?auto=compress&cs=tinysrgb&w=400',
      spots: 3,
      totalSpots: 12,
      tags: ['Avancé', 'Cardio', 'Force']
    },
    {
      id: 3,
      title: 'Aqua Zumba',
      category: 'Aqua',
      location: 'Piscine Keller - Paris 15ème',
      time: '20h00 - 21h00',
      instructor: 'Sofia Rodriguez',
      rating: 4.7,
      price: 28,
      image: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=400',
      spots: 12,
      totalSpots: 20,
      tags: ['Débutant', 'Cardio', 'Fun']
    },
    {
      id: 4,
      title: 'Méditation Pleine Conscience',
      category: 'Sport Zen',
      location: 'Centre Zen - Paris 6ème',
      time: '12h30 - 13h15',
      instructor: 'Antoine Legrand',
      rating: 4.9,
      price: 20,
      image: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=400',
      spots: 15,
      totalSpots: 25,
      tags: ['Tous niveaux', 'Relaxation', 'Bien-être']
    }
  ];

  const filteredActivities = activities.filter(activity => {
    return (
      activity.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedCategory === '' || activity.category === selectedCategory) &&
      (selectedLocation === '' || activity.location.includes(selectedLocation))
    );
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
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

      {/* Filters */}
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

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <p className="text-gray-600">
            {filteredActivities.length} activité{filteredActivities.length > 1 ? 's' : ''} trouvée{filteredActivities.length > 1 ? 's' : ''}
          </p>
          <button className="flex items-center space-x-2 text-gray-600 hover:text-orange-600 transition-colors">
            <Filter className="w-4 h-4" />
            <span>Plus de filtres</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredActivities.map((activity) => (
            <div key={activity.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors cursor-pointer">
                  <Heart className="w-5 h-5 text-gray-600 hover:text-red-500" />
                </div>
                <div className="absolute bottom-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {activity.category}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{activity.title}</h3>
                
                <div className="flex items-center space-x-2 text-gray-600 mb-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{activity.location}</span>
                </div>

                <div className="flex items-center space-x-2 text-gray-600 mb-2">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{activity.time}</span>
                </div>

                <div className="flex items-center space-x-2 text-gray-600 mb-4">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">{activity.spots} places restantes / {activity.totalSpots}</span>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{activity.rating}</span>
                    <span className="text-sm text-gray-500">- {activity.instructor}</span>
                  </div>
                  <span className="text-lg font-bold text-orange-600">{activity.price}€</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {activity.tags.map((tag, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                      {tag}
                    </span>
                  ))}
                </div>

                <button className="w-full bg-gradient-to-r from-amber-400 to-orange-500 text-white py-3 rounded-lg font-semibold hover:from-amber-500 hover:to-orange-600 transition-all duration-200 transform hover:scale-105">
                  Réserver maintenant
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}