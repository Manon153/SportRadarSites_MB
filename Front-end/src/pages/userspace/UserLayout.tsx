import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  User,
  Calendar,
  Building,
  Plus,
  Settings,
  BarChart3,
} from 'lucide-react';

const navItems = [
  { path: '', label: 'Tableau de bord', icon: <BarChart3 size={18} /> },
  { path: 'profil', label: 'Mon profil', icon: <User size={18} /> },
  { path: 'reservations', label: 'Mes réservations', icon: <Calendar size={18} /> },
  { path: 'entreprise', label: 'Espace Entreprise', icon: <Building size={18} /> },
  { path: 'proposer', label: 'Proposer une activité', icon: <Plus size={18} /> },
  { path: 'parametres', label: 'Paramètres', icon: <Settings size={18} /> },
];

export default function UserLayout() {
  return (
    <div className="flex flex-col md:flex-row gap-6 p-6">
      {/* Sidebar persistante */}
      <aside className="w-full md:w-1/4 bg-white p-6 rounded-lg shadow">
        <div className="flex items-center space-x-4 mb-6">
          <div className="bg-gradient-to-br from-orange-400 to-yellow-400 p-3 rounded-full text-white">
            <User size={24} />
          </div>
          <div>
            <p className="font-semibold text-gray-900">Sarah Martinez</p>
            <p className="text-sm text-gray-500">Membre Premium</p>
          </div>
        </div>

        <nav className="space-y-2">
          {navItems.map(({ path, label, icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === ''}
              className={({ isActive }) =>
                `flex items-center px-4 py-2 rounded-md font-medium text-base transition ${
                  isActive
                    ? 'bg-orange-50 text-orange-600'
                    : 'text-gray-700 hover:text-green-600'
                }`
              }
            >
              <span className="mr-3">{icon}</span>
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Zone des sous-routes */}
      <main className="flex-1 bg-white p-6 rounded-lg shadow">
        <Outlet />
      </main>
    </div>
  );
}
