import React from 'react';
import { Crown, CheckCircle, Star, Users, Calendar, Zap, Heart, Award, ArrowRight } from 'lucide-react';

export default function PersonalCoach() {
  const plans = [
    {
      name: 'Starter',
      price: 49,
      period: 'mois',
      description: 'Parfait pour débuter votre transformation',
      features: [
        '2 séances de coaching par mois',
        'Programme personnalisé',
        'Suivi nutritionnel de base',
        'Accès aux cours collectifs',
        'Support par chat'
      ],
      popular: false
    },
    {
      name: 'Premium',
      price: 89,
      period: 'mois',
      description: 'L\'accompagnement complet pour des résultats durables',
      features: [
        '4 séances de coaching par mois',
        'Programme ultra-personnalisé',
        'Suivi nutritionnel avancé',
        'Accès illimité aux cours',
        'Support prioritaire 7j/7',
        'Bilan mensuel détaillé',
        'Application mobile dédiée'
      ],
      popular: true
    },
    {
      name: 'Elite',
      price: 149,
      period: 'mois',
      description: 'L\'excellence du coaching pour les plus ambitieux',
      features: [
        '8 séances de coaching par mois',
        'Coach dédié 24h/24',
        'Programme holistique complet',
        'Suivi médical partenaire',
        'Matériel premium inclus',
        'Séances à domicile possible',
        'Coaching famille inclus'
      ],
      popular: false
    }
  ];

  const coaches = [
    {
      name: 'Sarah Martinez',
      specialty: 'Fitness & Bien-être',
      experience: '8 ans',
      image: 'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      clients: 150
    },
    {
      name: 'Antoine Dubois',
      specialty: 'Musculation & Performance',
      experience: '12 ans',
      image: 'https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      clients: 200
    },
    {
      name: 'Léa Petit',
      specialty: 'Yoga & Méditation',
      experience: '6 ans',
      image: 'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      clients: 120
    }
  ];

  const benefits = [
    {
      icon: Zap,
      title: 'Résultats 3x plus rapides',
      description: 'Atteignez vos objectifs en un temps record grâce à un programme optimisé'
    },
    {
      icon: Heart,
      title: 'Motivation permanente',
      description: 'Votre coach vous accompagne et vous motive à chaque étape'
    },
    {
      icon: Award,
      title: 'Expertise certifiée',
      description: 'Tous nos coachs sont diplômés et régulièrement formés'
    },
    {
      icon: Users,
      title: 'Communauté exclusive',
      description: 'Rejoignez un groupe de personnes partageant vos ambitions'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1200')] bg-cover bg-center opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center bg-gradient-to-r from-amber-400 to-orange-500 text-white px-6 py-2 rounded-full mb-6">
              <Crown className="w-5 h-5 mr-2" />
              <span className="font-semibold">Offre Premium</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Votre
              <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent"> coach personnel </span>
              vous attend
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Bénéficiez d'un accompagnement personnalisé par des experts certifiés 
              pour atteindre vos objectifs plus rapidement que jamais.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-amber-500 hover:to-orange-600 transition-all duration-200 transform hover:scale-105 shadow-lg">
                Commencer maintenant
              </button>
              <button className="bg-white text-orange-600 px-8 py-4 rounded-lg font-semibold text-lg border-2 border-orange-200 hover:bg-orange-50 transition-colors shadow-lg">
                Découvrir nos coachs
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Pourquoi choisir un coach personnel ?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              L'accompagnement personnalisé qui change tout
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="bg-gradient-to-r from-amber-400 to-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Choisissez votre formule
            </h2>
            <p className="text-xl text-gray-600">
              Des options flexibles adaptées à vos besoins et votre budget
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-lg overflow-hidden ${
                  plan.popular ? 'ring-2 ring-orange-500 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-center py-2 font-semibold">
                    Le plus populaire
                  </div>
                )}
                <div className={`p-8 ${plan.popular ? 'pt-12' : ''}`}>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}€</span>
                    <span className="text-gray-600">/{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white hover:from-amber-500 hover:to-orange-600 transform hover:scale-105'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    Choisir cette formule
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coaches Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Rencontrez nos coachs experts
            </h2>
            <p className="text-xl text-gray-600">
              Des professionnels passionnés et certifiés à votre service
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coaches.map((coach, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img
                  src={coach.image}
                  alt={coach.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{coach.name}</h3>
                  <p className="text-orange-600 font-semibold mb-2">{coach.specialty}</p>
                  <p className="text-gray-600 mb-4">{coach.experience} d'expérience</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{coach.rating}</span>
                    </div>
                    <span className="text-sm text-gray-500">{coach.clients} clients accompagnés</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="inline-flex items-center text-orange-600 font-semibold hover:text-orange-700 transition-colors">
              Voir tous nos coachs
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-400 to-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Prêt à transformer votre vie ?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Rejoignez plus de 1000 personnes qui ont déjà atteint leurs objectifs 
            grâce à nos coachs personnels.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-orange-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg">
              Commencer mon programme
            </button>
            <button className="bg-transparent text-white px-8 py-4 rounded-lg font-semibold text-lg border-2 border-white/30 hover:bg-white/10 transition-colors">
              Consultation gratuite
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}