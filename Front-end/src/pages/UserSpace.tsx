clear
import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { User, Calendar, Clock, Building, Plus, Settings, Bell, Heart, Award, BarChart3 } from 'lucide-react';

// Sub-components for user space
function UserDashboard() {
  const upcomingActivities = [
    {
      id: 1,
      title: 'Yoga Vinyasa Flow',
      date: '2024-01-20',
      time: '18h30',
      location: 'Studio Om - Paris 3ème',
      instructor: 'Marie Dubois'
    },
    {
      id: 2,
      title: 'CrossFit Intense',
      date: '2024-01-22',
      time: '19h00',
      location: 'FitBox - Paris 11ème',
      instructor: 'Thomas Martin'
    }
  ];

  const stats = [
    { label: 'Activités réservées', value: '12', icon: Calendar },
    { label: 'Heures d\'entraînement', value: '24h', icon: Clock },
    { label: 'Objectifs atteints', value: '8/10', icon: Award },
    { label: 'Streak actuel', value: '5 jours', icon: BarChart3 }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white p-6 rounded-xl">
        <h2 className="text-2xl font-bold mb-2">Bonjour Sarah ! 👋</h2>
        <p className="text-white/90">Prêt pour votre séance de yoga de ce soir ?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <Icon className="w-8 h-8 text-orange-500" />
                <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
              </div>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Prochaines activités</h3>
          <div className="space-y-4">
            {upcomingActivities.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <Calendar className="w-5 h-5 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{activity.title}</h4>
                  <p className="text-sm text-gray-600">{activity.instructor}</p>
                  <p className="text-sm text-gray-500">{activity.date} à {activity.time}</p>
                </div>
                <button className="text-orange-600 hover:text-orange-700 font-medium">
                  Voir détails
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Recommandations</h3>
          <div className="space-y-4">
            <div className="p-4 border border-orange-200 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Méditation du soir</h4>
              <p className="text-sm text-gray-600 mb-3">
                Complétez votre journée avec une séance de méditation relaxante.
              </p>
              <button className="bg-orange-100 text-orange-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-200 transition-colors">
                Réserver maintenant
              </button>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Nouveau : Aqua Fitness</h4>
              <p className="text-sm text-gray-600 mb-3">
                Découvrez notre nouvelle activité aquatique près de chez vous.
              </p>
              <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                En savoir plus
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function UserProfile() {
  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Mon profil</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
            <input
              type="text"
              value="Sarah Martinez"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value="sarah.martinez@email.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
            <input
              type="tel"
              value="+33 6 12 34 56 78"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Localisation</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
              <option>Paris</option>
              <option>Lyon</option>
              <option>Marseille</option>
            </select>
          </div>
        </div>
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Objectifs sportifs</label>
          <div className="flex flex-wrap gap-2">
            {['Remise en forme', 'Perte de poids', 'Renforcement musculaire', 'Flexibilité', 'Bien-être mental'].map((goal) => (
              <span key={goal} className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
                {goal}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-8">
          <button className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-amber-500 hover:to-orange-600 transition-all duration-200">
            Mettre à jour le profil
          </button>
        </div>
      </div>
    </div>
  );
}

function UserBookings() {
  const bookings = [
    {
      id: 1,
      title: 'Yoga Vinyasa Flow',
      date: '2024-01-20',
      time: '18h30',
      location: 'Studio Om - Paris 3ème',
      status: 'confirmé',
      price: 25
    },
    {
      id: 2,
      title: 'CrossFit Intense',
      date: '2024-01-18',
      time: '19h00',
      location: 'FitBox - Paris 11ème',
      status: 'terminé',
      price: 35
    },
    {
      id: 3,
      title: 'Méditation Pleine Conscience',
      date: '2024-01-15',
      time: '12h30',
      location: 'Centre Zen - Paris 6ème',
      status: 'terminé',
      price: 20
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Mes réservations</h2>
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div key={booking.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900">{booking.title}</h3>
                  <p className="text-sm text-gray-600">{booking.location}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  booking.status === 'confirmé' 
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {booking.status}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-500">
                  {booking.date} à {booking.time}
                </div>
                <div className="flex items-center space-x-4">
                  <span className="font-semibold text-gray-900">{booking.price}€</span>
                  {booking.status === 'confirmé' && (
                    <button className="text-red-600 hover:text-red-700 text-sm font-medium">
                      Annuler
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BusinessSpace() {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-blue-400 to-blue-500 text-white p-6 rounded-xl">
        <h2 className="text-2xl font-bold mb-2">Espace Entreprise</h2>
        <p className="text-white/90">Gérez vos activités d'équipe et le bien-être de vos collaborateurs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <Building className="w-8 h-8 text-blue-500 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Team Building</h3>
          <p className="text-gray-600 mb-4">Organisez des activités sportives pour renforcer la cohésion d'équipe.</p>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors">
            Découvrir
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <Heart className="w-8 h-8 text-blue-500 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Bien-être au travail</h3>
          <p className="text-gray-600 mb-4">Programmes de sport et relaxation pour vos employés.</p>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors">
            Découvrir
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <BarChart3 className="w-8 h-8 text-blue-500 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Suivi des performances</h3>
          <p className="text-gray-600 mb-4">Tableaux de bord pour suivre l'engagement de vos équipes.</p>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors">
            Découvrir
          </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Demande de devis entreprise</h3>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Nom de l'entreprise"
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="email"
            placeholder="Email professionnel"
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="number"
            placeholder="Nombre d'employés"
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option>Type d'activité souhaitée</option>
            <option>Team Building</option>
            <option>Cours réguliers</option>
            <option>Événements ponctuels</option>
          </select>
          <textarea
            placeholder="Description de vos besoins"
            rows={4}
            className="md:col-span-2 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          ></textarea>
          <button
            type="submit"
            className="md:col-span-2 bg-gradient-to-r from-blue-400 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-500 hover:to-blue-600 transition-all duration-200"
          >
            Envoyer la demande
          </button>
        </form>
      </div>
    </div>
  );
}

function ProposeActivity() {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-green-400 to-green-500 text-white p-6 rounded-xl">
        <h2 className="text-2xl font-bold mb-2">Proposer une activité</h2>
        <p className="text-white/90">Partagez votre passion et rejoignez notre communauté de coachs</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Informations sur l'activité</h3>
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nom de l'activité</label>
              <input
                type="text"
                placeholder="Ex: Yoga Vinyasa débutant"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Catégorie</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                <option>Choisir une catégorie</option>
                <option>Fitness</option>
                <option>Yoga</option>
                <option>Sport Zen</option>
                <option>Aqua</option>
                <option>Danse</option>
                <option>Arts Martiaux</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              rows={4}
              placeholder="Décrivez votre activité, les bénéfices, le niveau requis..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            ></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Prix (€)</label>
              <input
                type="number"
                placeholder="25"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Durée (min)</label>
              <input
                type="number"
                placeholder="60"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Capacité max</label>
              <input
                type="number"
                placeholder="15"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Lieu</label>
            <input
              type="text"
              placeholder="Adresse complète"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Créneaux disponibles</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'].map((day) => (
                <label key={day} className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded text-green-500 focus:ring-green-500" />
                  <span className="text-sm text-gray-700">{day}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              className="bg-gradient-to-r from-green-400 to-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-500 hover:to-green-600 transition-all duration-200"
            >
              Soumettre l'activité
            </button>
            <button
              type="button"
              className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
            >
              Sauvegarder en brouillon
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function UserSpace() {
  const location = useLocation();
  const currentPath = location.pathname;

  const navigation = [
    { name: 'Tableau de bord', href: '/espace-client', icon: BarChart3 },
    { name: 'Mon profil', href: '/espace-client/profil', icon: User },
    { name: 'Mes réservations', href: '/espace-client/reservations', icon: Calendar },
    { name: 'Espace Entreprise', href: '/espace-client/entreprise', icon: Building },
    { name: 'Proposer une activité', href: '/espace-client/proposer', icon: Plus },
    { name: 'Paramètres', href: '/espace-client/parametres', icon: Settings },
  ];

  const isActive = (href: string) => {
    if (href === '/espace-client') {
      return currentPath === href;
    }
    return currentPath.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Sarah Martinez</h3>
                  <p className="text-sm text-gray-600">Membre Premium</p>
                </div>
              </div>
              <nav className="space-y-2">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                        isActive(item.href)
                          ? 'bg-orange-50 text-orange-600'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <Routes>
              <Route path="/" element={<UserDashboard />} />
              <Route path="/profil" element={<UserProfile />} />
              <Route path="/reservations" element={<UserBookings />} />
              <Route path="/entreprise" element={<BusinessSpace />} />
              <Route path="/proposer" element={<ProposeActivity />} />
              <Route path="/parametres" element={
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Paramètres</h2>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">Notifications email</h3>
                        <p className="text-sm text-gray-600">Recevoir les confirmations et rappels</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">Notifications push</h3>
                        <p className="text-sm text-gray-600">Rappels sur votre appareil</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                      </label>
                    </div>
                  </div>
                </div>
              } />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
}