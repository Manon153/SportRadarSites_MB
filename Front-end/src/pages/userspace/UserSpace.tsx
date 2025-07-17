import React from 'react';
import { BarChart3, User, Calendar, Building, Plus, Settings } from 'lucide-react';
import UserDashboard from './UserDashboard';
import UserProfile from './UserProfile';
import UserBookings from './UserBookings';
import BusinessSpace from './BusinessSpace';
import ProposeActivity from './ProposeActivity';
import SectionHeader  from './components/SectionHeader';


export function UserSpace() {
  const navigation = [
    { name: 'Tableau de bord', href: '#dashboard', icon: BarChart3 },
    { name: 'Mon profil', href: '#profil', icon: User },
    { name: 'Mes réservations', href: '#reservations', icon: Calendar },
    { name: 'Espace Entreprise', href: '#entreprise', icon: Building },
    { name: 'Proposer une activité', href: '#proposer', icon: Plus },
    { name: 'Paramètres', href: '#parametres', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Barre de navigation horizontale */}
      <div className="bg-white shadow sticky top-[72px] z-30">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap justify-center gap-6">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center gap-2 text-gray-700 hover:text-orange-600 font-medium transition"
              >
                <Icon className="w-5 h-5" />
                <span>{item.name}</span>
              </a>
            );
          })}
        </div>
      </div>

      {/* Contenu empilé */}
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-24 scroll-smooth">
        <section id="dashboard">
          <UserDashboard />
        </section>

        <section id="profil">
          <UserProfile />
        </section>

        <section id="reservations">
          <UserBookings />
        </section>

        <section id="entreprise">
          <BusinessSpace />
        </section>

        <section id="proposer" className="space-y-6">
         <SectionHeader
          title="Proposer une activité"
          subtitle="Partagez votre passion et rejoignez notre communauté de coachs"
          color="green"
          />
          <ProposeActivity />
        </section>


        <section id="parametres">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Paramètres</h2>
            <p className="text-gray-600">Ici, vous pourrez modifier vos préférences personnelles.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
