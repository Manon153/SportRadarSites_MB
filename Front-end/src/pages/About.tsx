import React, { useState } from 'react';
import {
  Heart,
  Users,
  Award,
  Target,
  Zap,
  Shield,
  Globe,
  Star,
} from 'lucide-react';
import Modal from '@/components/Modal';
import RegistrationForm from '@/components/RegistrationForm';


export default function About() {
  const [showModal, setShowModal] = useState(false);

  const values = [
    {
      icon: Heart,
      title: 'Passion du sport',
      description:
        'Nous croyons que le sport transforme les vies et crée des communautés plus fortes',
    },
    {
      icon: Users,
      title: 'Communauté inclusive',
      description:
        'Un espace bienveillant où chacun peut trouver sa place, quel que soit son niveau',
    },
    {
      icon: Award,
      title: 'Excellence',
      description:
        'Nous sélectionnons les meilleurs coachs et structures pour garantir une qualité optimale',
    },
    {
      icon: Target,
      title: 'Objectifs personnalisés',
      description:
        'Chaque parcours est unique, nous adaptons nos services à vos besoins spécifiques',
    },
  ];

  const team = [
    {
      name: 'Sarah Martinez',
      role: 'Co-fondatrice & CEO',
      image:
        'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=400',
      description:
        "Ancienne athlète de haut niveau, Sarah a créé Sport Radar pour démocratiser l'accès au sport de qualité.",
    },
    {
      name: 'Thomas Dubois',
      role: 'Co-fondateur & CTO',
      image:
        'https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=400',
      description:
        'Expert en technologie et passionné de fitness, Thomas développe notre plateforme innovante.',
    },
    {
      name: 'Marie Legrand',
      role: 'Directrice des Partenariats',
      image:
        'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=400',
      description:
        'Marie noue des relations avec les meilleurs coachs et salles de sport de France.',
    },
  ];

  const stats = [
    { number: '10,000+', label: 'Utilisateurs actifs' },
    { number: '500+', label: 'Coachs partenaires' },
    { number: '50+', label: 'Villes couvertes' },
    { number: '4.9/5', label: 'Note moyenne' },
  ];

  return (
    <>
      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
       <RegistrationForm />
      </Modal>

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

        {/* Sections suivantes */}
        {/* ... (histoire, valeurs, équipe, stats, mission) */}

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
      </div>
    </>
  );
}
