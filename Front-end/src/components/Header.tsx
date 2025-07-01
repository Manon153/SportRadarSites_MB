import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import sportRadarLogo from '../assets/images/sport-radar-logo.png';
import RegistrationModal from './RegistrationModal';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Accueil', href: '/' },
    { name: 'Activités', href: '/activites' },
    { name: 'Coach', href: '/coach' },
    { name: 'Carte', href: '/carte' },
    { name: 'Blog', href: '/blog' },
    { name: 'À propos', href: '/a-propos' },
  ];

  const isActive = (href: string) => location.pathname === href;

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <img
                  src={sportRadarLogo}
                  alt="Sport Radar Logo"
                  className="h-16 w-auto transition-all duration-200 group-hover:scale-105"
                />
              </div>
            </Link>

            {/* Navigation Desktop */}
            <nav className="hidden md:flex space-x-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium font-body transition-all duration-200 ${
                    isActive(item.href)
                      ? 'text-sport-orange bg-sport-orange/10 font-semibold'
                      : 'text-sport-black hover:text-sport-orange hover:bg-sport-orange/5'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <Link
                to="/espace-client"
                className="flex items-center space-x-2 text-sport-black hover:text-sport-orange transition-colors duration-200 font-medium"
              >
                <User className="h-4 w-4" />
                <span className="text-sm font-body">Mon espace</span>
              </Link>
              <button
                onClick={() => setIsModalOpen(true)}
                className="btn-primary"
              >
                Inscription
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg text-sport-black hover:text-sport-orange hover:bg-sport-orange/5 transition-all duration-200"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100 bg-white">
              <nav className="flex flex-col space-y-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`px-4 py-3 rounded-lg text-base font-medium font-body transition-all duration-200 ${
                      isActive(item.href)
                        ? 'text-sport-orange bg-sport-orange/10 font-semibold'
                        : 'text-sport-black hover:text-sport-orange hover:bg-sport-orange/5'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-4 space-y-3 border-t border-gray-100 mt-2">
                  <Link
                    to="/espace-client"
                    className="flex items-center space-x-2 px-4 py-2 text-sport-black hover:text-sport-orange transition-colors duration-200 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <User className="h-4 w-4" />
                    <span>Mon espace</span>
                  </Link>
                  <div className="px-4">
                    <button
                      className="w-full btn-primary"
                      onClick={() => {
                        setIsMenuOpen(false);
                        setIsModalOpen(true);
                      }}
                    >
                      Inscription
                    </button>
                  </div>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      <RegistrationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
