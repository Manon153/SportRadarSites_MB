import React from 'react';
import { Heart, Users, Award, Target, Zap, Shield, Globe, Star } from 'lucide-react';
import { useState } from 'react';
import RegistrationModal from '@/components/RegistrationModal.tsx';

export function About() {
  const [showModal, setShowModal] = useState(false);
  
  const values = [
    {
      icon: Heart,
      title: 'Passion du sport',
      description: 'Nous croyons que le sport transforme les vies et crée des communautés plus fortes'
    },
    {
      icon: Users,
      title: 'Communauté inclusive',
      description: 'Un espace bienveillant où chacun peut trouver sa place, quel que soit son niveau'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Nous sélectionnons les meilleurs coachs et structures pour garantir une qualité optimale'
    },
    {
      icon: Target,
      title: 'Objectifs personnalisés',
      description: 'Chaque parcours est unique, nous adaptons nos services à vos besoins spécifiques'
    }
  ];

  const team = [
    {
      name: 'Sarah Martinez',
      role: 'Co-fondatrice & CEO',
      image: 'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Ancienne athlète de haut niveau, Sarah a créé Sport Radar pour démocratiser l\'accès au sport de qualité.'
    },
    {
      name: 'Thomas Dubois',
      role: 'Co-fondateur & CTO',
      image: 'https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Expert en technologie et passionné de fitness, Thomas développe notre plateforme innovante.'
    },
    {
      name: 'Marie Legrand',
      role: 'Directrice des Partenariats',
      image: 'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Marie noue des relations avec les meilleurs coachs et salles de sport de France.'
    }
  ];

  const stats = [
    { number: '10,000+', label: 'Utilisateurs actifs' },
    { number: '500+', label: 'Coachs partenaires' },
    { number: '50+', label: 'Villes couvertes' },
    { number: '4.9/5', label: 'Note moyenne' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1200')] bg-cover bg-center opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Notre
              <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent"> mission </span>
              vous inspire
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Rendre le sport accessible à tous en connectant les passionnés avec les meilleurs coachs 
              et activités près de chez eux.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Notre histoire
              </h2>
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  Sport Radar est née d'un constat simple : il était trop compliqué de trouver 
                  l'activité sportive parfaite près de chez soi. En 2023, nos co-fondateurs 
                  Sarah et Thomas ont décidé de changer les choses.
                </p>
                <p>
                  Ancienne athlète de haut niveau, Sarah connaissait l'importance d'un bon 
                  encadrement sportif. Thomas, développeur passionné de fitness, apportait 
                  l'expertise technique nécessaire pour créer une plateforme révolutionnaire.
                </p>
                <p>
                  Aujourd'hui, Sport Radar connecte des milliers de sportifs avec des coachs 
                  exceptionnels et des activités variées, créant une communauté dynamique 
                  et bienveillante.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Équipe Sport Radar"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-500/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nos valeurs
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Les principes qui guident chacune de nos actions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
                  <div className="bg-gradient-to-r from-amber-400 to-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Rencontrez l'équipe
            </h2>
            <p className="text-xl text-gray-600">
              Les visionnaires derrière Sport Radar
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-48 h-48 rounded-full mx-auto object-cover shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-orange-500/20 to-transparent rounded-full"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-orange-600 font-semibold mb-4">{member.role}</p>
                <p className="text-gray-600 max-w-sm mx-auto">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-amber-400 to-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Sport Radar en chiffres
            </h2>
            <p className="text-xl text-white/90">
              Notre impact sur la communauté sportive
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-white/90 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-50 rounded-2xl p-12">
            <div className="text-center mb-12">
              <Zap className="w-16 h-16 text-orange-500 mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Notre mission pour l'avenir
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <Shield className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Sécurité & Qualité</h3>
                <p className="text-gray-600">
                  Garantir les plus hauts standards de sécurité et de qualité pour tous nos utilisateurs.
                </p>
              </div>
              <div className="text-center">
                <Globe className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Expansion Nationale</h3>
                <p className="text-gray-600">
                  Étendre notre réseau pour couvrir l'ensemble du territoire français.
                </p>
              </div>
              <div className="text-center">
                <Star className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Innovation Continue</h3>
                <p className="text-gray-600">
                  Développer de nouvelles fonctionnalités pour enrichir l'expérience utilisateur.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Rejoignez l'aventure Sport Radar
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Que vous soyez sportif passionné, coach professionnel ou salle de sport, 
            il y a une place pour vous dans notre communauté.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowModal(true)}
              className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-amber-500 hover:to-orange-600 transition-all duration-200 transform hover:scale-105">
              Créer mon compte
            </button>
            <button className="bg-transparent text-white px-8 py-4 rounded-lg font-semibold text-lg border-2 border-white/30 hover:bg-white/10 transition-colors">
              Devenir partenaire
            </button>
          </div>
        </div>
      </section>
      
    <RegistrationModal isOpen={showModal} onClose={() => setShowModal(false)} />

    </div>
  );
}