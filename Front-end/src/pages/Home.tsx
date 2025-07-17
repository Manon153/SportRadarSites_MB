import React from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, Star, Zap, Heart, Award, ArrowRight, Target } from 'lucide-react';
import { useState } from 'react';
import Modal from '@/components/Modal';
import RegistrationForm from '@/components/RegistrationForm';


export default function Home() {
  const [openModal, setOpenModal] = useState(false);

  const features = [
    {
      icon: Search,
      title: 'Recherche intelligente',
      description: 'Trouvez votre activité idéale par lieu, type, horaire ou ambiance'
    },
    {
      icon: MapPin,
      title: 'Carte interactive',
      description: 'Visualisez toutes les activités autour de vous en temps réel'
    },
    {
      icon: Users,
      title: 'Coach personnalisé',
      description: 'Bénéficiez d\'un accompagnement sur-mesure avec nos experts'
    },
    {
      icon: Calendar,
      title: 'Réservation simple',
      description: 'Réservez et gérez vos activités en quelques clics'
    }
  ];

  const categories = [
    { name: 'Fitness', image: 'https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg?auto=compress&cs=tinysrgb&w=400', count: '45+ activités' },
    { name: 'Yoga', image: 'https://images.pexels.com/photos/3094230/pexels-photo-3094230.jpeg?auto=compress&cs=tinysrgb&w=400', count: '32+ activités' },
    { name: 'Sport Zen', image: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=400', count: '28+ activités' },
    { name: 'Aqua', image: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=400', count: '18+ activités' }
  ];

  const stats = [
    { number: '10K+', label: 'Utilisateurs actifs', icon: Users },
    { number: '500+', label: 'Coachs experts', icon: Award },
    { number: '50+', label: 'Villes couvertes', icon: MapPin },
    { number: '4.9/5', label: 'Note moyenne', icon: Star }
  ];

  return (
    <div className="min-h-screen bg-sport-gray">
      <Modal isOpen={openModal} onClose={() => setOpenModal(false)}>
        <RegistrationForm />
      </Modal>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-white via-sport-gray to-gray-100 py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1200')] bg-cover bg-center opacity-5"></div>
        
        {/* Animated background elements */}
        <div className="absolute top-20 right-20 w-32 h-32 bg-sport-orange/10 rounded-full animate-float"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-sport-orange/5 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center bg-sport-orange/10 text-sport-orange px-6 py-2 rounded-full mb-8 font-medium">
              <Target className="w-4 h-4 mr-2" />
              <span>Plateforme #1 du sport local</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-title font-bold text-sport-black mb-8 leading-tight">
              Découvrez le
              <span className="text-gradient block"> sport </span>
              qui vous ressemble
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto font-body leading-relaxed">
              Trouvez facilement des activités sportives locales, connectez-vous avec des coachs experts 
              et transformez votre quotidien en aventure sportive.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/activites"
                className="btn-primary text-lg px-8 py-4 inline-flex items-center justify-center space-x-2 shadow-xl"
              >
                <Search className="w-5 h-5" />
                <span>Trouver une activité</span>
              </Link>
              <Link
                to="/carte"
                className="btn-secondary text-lg px-8 py-4 inline-flex items-center justify-center space-x-2 shadow-lg"
              >
                <MapPin className="w-5 h-5" />
                <span>Explorer la carte</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="bg-sport-orange/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-sport-orange/20 transition-colors duration-200">
                    <Icon className="w-8 h-8 text-sport-orange" />
                  </div>
                  <div className="text-3xl md:text-4xl font-title font-bold text-sport-black mb-2">
                    {stat.number}
                  </div>
                  <p className="text-gray-600 font-body">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-sport-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-title font-bold text-sport-black mb-6">
              Pourquoi choisir Sport Radar ?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-body">
              Une plateforme conçue pour révolutionner votre expérience sportive
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-lg card-hover text-center group">
                  <div className="bg-sport-orange w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-title font-bold text-sport-black mb-4">{feature.title}</h3>
                  <p className="text-gray-600 font-body leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-title font-bold text-sport-black mb-6">
              Explorez nos catégories
            </h2>
            <p className="text-xl text-gray-600 font-body">
              Du fitness dynamique aux activités zen, trouvez votre équilibre parfait
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl shadow-xl card-hover">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sport-black/80 via-sport-black/20 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-2xl font-title font-bold mb-2">{category.name}</h3>
                    <p className="text-white/90 font-body">{category.count}</p>
                  </div>
                  <div className="absolute top-4 right-4 bg-sport-orange text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coach Section */}
      <section className="py-20 bg-sport-orange text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-sport-orange to-amber-600"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-48 translate-x-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-32 -translate-x-32"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/10 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <Zap className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-title font-bold mb-6">
            Accélérez vos résultats avec un coach personnel
          </h2>
          <p className="text-xl mb-12 text-white/90 max-w-3xl mx-auto font-body leading-relaxed">
            Bénéficiez d'un accompagnement personnalisé, de programmes sur-mesure 
            et de conseils d'experts pour atteindre vos objectifs plus rapidement.
          </p>
          <div className="flex items-center justify-center space-x-12 mb-12">
            <div className="flex items-center space-x-3">
              <Star className="w-6 h-6" />
              <span className="font-body font-medium">Coachs certifiés</span>
            </div>
            <div className="flex items-center space-x-3">
              <Heart className="w-6 h-6" />
              <span className="font-body font-medium">Suivi personnalisé</span>
            </div>
            <div className="flex items-center space-x-3">
              <Award className="w-6 h-6" />
              <span className="font-body font-medium">Résultats garantis</span>
            </div>
          </div>
          <Link
            to="/coach"
            className="bg-white text-sport-orange px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-200 inline-flex items-center space-x-2 shadow-xl hover:scale-105"
          >
            <span>Découvrir l'offre Premium</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-sport-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-title font-bold mb-6">
            Prêt à transformer votre quotidien ?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-body leading-relaxed">
            Rejoignez des milliers d'utilisateurs qui ont déjà trouvé leur passion sportive sur Sport Radar.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button onClick={() => setOpenModal(true)}
              className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-amber-500 hover:to-orange-600 transition-all duration-200 transform hover:scale-105">
              Créer mon compte gratuit
            </button>
            <Link
              to="/a-propos"
              className="bg-transparent text-white px-8 py-4 rounded-lg font-semibold text-lg border-2 border-white/30 hover:bg-white/10 transition-colors duration-200"
            >
              En savoir plus
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}