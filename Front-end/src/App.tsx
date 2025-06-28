import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { FindActivity } from './pages/FindActivity';
import { PersonalCoach } from './pages/PersonalCoach';
import { InteractiveMap } from './pages/InteractiveMap';
import { UserSpace } from './pages/UserSpace';
import { Blog } from './pages/Blog';
import { About } from './pages/About';
import RegistrationModal from './components/RegistrationModal'; // <== ajout

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false); // <== ajout

  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header onOpenModal={() => setIsModalOpen(true)} /> {/* <== ajout de la prop */}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/activites" element={<FindActivity />} />
            <Route path="/coach" element={<PersonalCoach />} />
            <Route path="/carte" element={<InteractiveMap />} />
            <Route path="/espace-client/*" element={<UserSpace />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/a-propos" element={<About />} />
          </Routes>
        </main>
        <Footer />
        <RegistrationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} /> {/* <== modal */}
      </div>
    </Router>
  );
}

export default App;
