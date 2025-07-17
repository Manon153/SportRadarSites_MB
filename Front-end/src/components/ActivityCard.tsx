// src/components/ActivityCard.tsx
import React from 'react';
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

const ActivityCard = ({ activity }: Props) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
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
          <span className="text-sm">
            {activity.spots} places restantes / {activity.totalSpots}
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

        <button className="w-full bg-gradient-to-r from-amber-400 to-orange-500 text-white py-3 rounded-lg font-semibold hover:from-amber-500 hover:to-orange-600 transition-all duration-200 transform hover:scale-105">
          Réserver maintenant
        </button>
      </div>
    </div>
  );
};

export default ActivityCard;
