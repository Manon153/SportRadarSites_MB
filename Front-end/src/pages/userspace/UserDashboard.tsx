import React from "react";
import { Calendar, Clock, Award, BarChart3 } from "lucide-react";

const UserDashboard = () => {
  const stats = [
    { label: "Activités réservées", value: "12", icon: Calendar },
    { label: "Heures d'entraînement", value: "24h", icon: Clock },
    { label: "Objectifs atteints", value: "8/10", icon: Award },
    { label: "Streak actuel", value: "5 jours", icon: BarChart3 }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <Icon className="w-8 h-8 text-orange-500" />
              <span className="text-2xl font-bold text-gray-900">
                {stat.value}
              </span>
            </div>
            <p className="text-gray-600">{stat.label}</p>
          </div>
        );
      })}
    </div>
  );
};

export default UserDashboard;
