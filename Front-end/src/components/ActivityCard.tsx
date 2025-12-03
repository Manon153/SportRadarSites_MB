// src/components/ActivityCard.tsx
import React, { useState } from 'react';
import { MapPin, Clock, Users, Star, Heart } from 'lucide-react';

export type Activity = {
  id: number;
  title: string;
  category: string;
  location: string;
  time: string;
  instructor: string;
  rating: number;
  price: number;
  image: string;
  spots: number;
  totalSpots: number;
  tags: string[];
};

type Props = {
  activity: Activity;
};

// Images par catégorie
const categoryImages: Record<string, string> = {
  Fitness:
    'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400',
  Yoga:
    'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=400',
  'Sport Zen':
    'https://images.pexels.com/photos/317157/pexels-photo-317157.jpeg?auto=compress&cs=tinysrgb&w=400',
  Aqua:
    'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=400',
  Danse:
    'https://images.pexels.com/photos/1701194/pexels-photo-1701194.jpeg?auto=compress&cs=tinysrgb&w=400',
  
  'Arts Martiaux':
   'https://karatecoaching.com/wp-content/uploads/2012/08/3.jpg',
   
  Running:
    'https://images.pexels.com/photos/1199590/pexels-photo-1199590.jpeg?auto=compress&cs=tinysrgb&w=400',
};

const getActivityImage = (activity: Activity) => {
  return categoryImages[activity.category.trim()] || activity.image;
};

const formatLocation = (location: string) => {
  if (!location || location.trim() === '') return 'Lieu non renseigné';

  const arrondissementMatch = location.match(/(\d+)ème/);
  if (!arrondissementMatch) return location;

  const num = parseInt(arrondissementMatch[1], 10);

  const cityMatch = location.match(/\b(Paris|Lyon|Marseille)\b/i);
  const city = cityMatch ? cityMatch[1].toLowerCase() : 'paris';

  const prefixes: Record<string, string> = {
    paris: '750',
    lyon: '690',
    marseille: '130',
  };

  const postalCode = `${prefixes[city]}${num.toString().padStart(2, '0')}`;

  const cleanLocation = location
    .replace(/\s*(Paris|Lyon|Marseille)\s*\d+ème/i, '')
    .trim();

  return `${cleanLocation}, ${postalCode} ${city.charAt(0).toUpperCase() + city.slice(1)}`;
};

const ActivityCard = ({ activity }: Props) => {
  // État interne pour spots + confirmation
  const [spots, setSpots] = useState(activity.spots);
  const [reserved, setReserved] = useState(false);

  const handleReserve = () => {
    if (spots <= 0) return; // sécurité

    setSpots(spots - 1);
    setReserved(true);

    setTimeout(() => setReserved(false), 2000);
  };

  const isFull = spots === 0;

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative">
        <img
          src={getActivityImage(activity)}
          alt={activity.title}
          className="w-full h-48 object-cover"
        />

        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white cursor-pointer">
          <Heart className="w-5 h-5 text-gray-600 hover:text-red-500" />
        </div>

        <div className="absolute bottom-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
          {activity.category}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {activity.title}
        </h3>

        <div className="flex items-center space-x-2 text-gray-600 mb-2">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{formatLocation(activity.location)}</span>
        </div>

        <div className="flex items-center space-x-2 text-gray-600 mb-2">
          <Clock className="w-4 h-4" />
          <span className="text-sm">{activity.time}</span>
        </div>

        <div className="flex items-center space-x-2 text-gray-600 mb-4">
          <Users className="w-4 h-4" />
          <span className="text-sm">
            {spots} places restantes / {activity.totalSpots}
          </span>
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
            <span
              key={index}
              className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* BOUTON */}
        <button
          onClick={handleReserve}
          disabled={isFull}
          className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 transform
            ${isFull
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-amber-400 to-orange-500 text-white hover:from-amber-500 hover:to-orange-600 hover:scale-105'}
          `}
        >
          {isFull ? 'Complet' : 'Réserver maintenant'}
        </button>

        {/* MESSAGE DE CONFIRMATION */}
        {reserved && (
          <div className="mt-3 w-full bg-green-500 text-white text-center py-2 rounded-lg animate-fade-in">
            ✔ Réservation confirmée !
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityCard;
