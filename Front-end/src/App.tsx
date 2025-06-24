import React from 'react';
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

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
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
      </div>
    </Router>
  );
}

export default App;