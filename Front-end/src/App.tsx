import React, { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';

import {
  Home,
  FindActivity,
  PersonalCoach,
  InteractiveMap,
  Blog,
  About,
} from './pages';

import Modal from '@/components/Modal';
import RegistrationForm from '@/components/RegistrationForm';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

import UserLayout from './pages/userspace/UserLayout';
import Dashboard from './pages/userspace/Dashboard';
import UserProfile from './pages/userspace/UserProfile';
import Reservations from './pages/userspace/Reservations';
import CompanySpace from './pages/userspace/CompanySpace';
import ProposeActivity from './pages/userspace/ProposeActivity';
import Settings from './pages/userspace/Settings';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/activites" element={<FindActivity />} />
            <Route path="/coach" element={<PersonalCoach />} />
            <Route path="/carte" element={<InteractiveMap />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/a-propos" element={<About />} />

            {/* Routes utilisateurs avec layout commun */}
            <Route path="/espace-client" element={<UserLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="profil" element={<UserProfile />} />
              <Route path="reservations" element={<Reservations />} />
              <Route path="entreprise" element={<CompanySpace />} />
              <Route path="proposer" element={<ProposeActivity />} />
              <Route path="parametres" element={<Settings />} />
            </Route>
          </Routes>
        </main>

        <Footer />

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <RegistrationForm setIsModalOpen={setIsModalOpen} />
        </Modal>
      </div>
    </Router>
  );
}
export default App;
