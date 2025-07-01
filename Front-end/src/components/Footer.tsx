import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import sportRadarLogo from '../assets/images/sport-radar-logo2.png';
import Modal from './Modal';
import LegalContent from './LegalContent';
import PrivacyContent from './PrivacyContent';
import CGUContent from './CGUContent';

export function Footer() {
  const [isLegalOpen, setIsLegalOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isCGUOpen, setIsCGUOpen] = useState(false);

  return (
    <footer className="bg-sport-black text-white">
      {/* Newsletter Section */}
      <div className="bg-sport-orange">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h3 className="text-3xl font-title font-bold text-white mb-4">
              Restez connecté à l'énergie du sport !
            </h3>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto font-body text-lg">
              Recevez nos dernières activités, conseils bien-être et offres exclusives directement dans votre boîte mail.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-6 py-4 rounded-xl text-sport-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 font-body"
              />
              <button className="bg-white text-sport-orange px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-200">
                S'abonner
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center space-x-3 mb-6">
              <img 
                src={sportRadarLogo} 
                alt="Sport Radar Logo" 
                className="h-13 w-auto"
              />
            </Link>
            <p className="text-gray-400 mb-8 font-body leading-relaxed">
              Votre plateforme de découverte d'activités sportives locales. 
              Bougez, vibrez, vivez pleinement !
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-sport-orange transition-colors duration-200 p-2 rounded-lg hover:bg-sport-orange/10">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-sport-orange transition-colors duration-200 p-2 rounded-lg hover:bg-sport-orange/10">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-sport-orange transition-colors duration-200 p-2 rounded-lg hover:bg-sport-orange/10">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-sport-orange transition-colors duration-200 p-2 rounded-lg hover:bg-sport-orange/10">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-lg font-title font-bold mb-6">Navigation</h4>
            <ul className="space-y-3">
              <li><Link to="/activites" className="text-gray-400 hover:text-sport-orange transition-colors duration-200 font-body">Trouver une activité</Link></li>
              <li><Link to="/coach" className="text-gray-400 hover:text-sport-orange transition-colors duration-200 font-body">Coach personnalisé</Link></li>
              <li><Link to="/carte" className="text-gray-400 hover:text-sport-orange transition-colors duration-200 font-body">Carte interactive</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-sport-orange transition-colors duration-200 font-body">Blog</Link></li>
              <li><Link to="/a-propos" className="text-gray-400 hover:text-sport-orange transition-colors duration-200 font-body">À propos</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-title font-bold mb-6">Services</h4>
            <ul className="space-y-3">
              <li><Link to="/espace-client" className="text-gray-400 hover:text-sport-orange transition-colors duration-200 font-body">Espace utilisateur</Link></li>
              <li><Link to="/espace-client/entreprise" className="text-gray-400 hover:text-sport-orange transition-colors duration-200 font-body">Espace entreprise</Link></li>
              <li><Link to="/espace-client/propositions" className="text-gray-400 hover:text-sport-orange transition-colors duration-200 font-body">Proposer une activité</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-sport-orange transition-colors duration-200 font-body">FAQ</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-title font-bold mb-6">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="h-5 w-5 text-sport-orange" />
                <span className="font-body">contact@sportradar.fr</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="h-5 w-5 text-sport-orange" />
                <span className="font-body">01 23 45 67 89</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="h-5 w-5 text-sport-orange" />
                <span className="font-body">Paris, France</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm font-body">
            © 2024 Sport Radar. Tous droits réservés.
          </p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <button onClick={() => setIsLegalOpen(true)} className="text-gray-400 hover:text-sport-orange text-sm transition-colors duration-200 font-body">
              Mentions légales
            </button>
            <button onClick={() => setIsPrivacyOpen(true)} className="text-gray-400 hover:text-sport-orange text-sm transition-colors duration-200 font-body">
              Politique de confidentialité
            </button>
            <button onClick={() => setIsCGUOpen(true)} className="text-gray-400 hover:text-sport-orange text-sm transition-colors duration-200 font-body">
              CGU
            </button>
          </div>
        </div>
      </div>

      <Modal isOpen={isLegalOpen} onClose={() => setIsLegalOpen(false)}>
        <LegalContent />
      </Modal>
      <Modal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)}>
        <PrivacyContent />
      </Modal>
      <Modal isOpen={isCGUOpen} onClose={() => setIsCGUOpen(false)}>
        <CGUContent />
      </Modal>
    </footer>
  );
}
