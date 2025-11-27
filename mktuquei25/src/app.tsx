import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AdDetails from './pages/AdDetails';
import CreateAd from './pages/CreateAd';
import Profile from './pages/Profile';
import MktComu from './pages/MktComu';
import Admin from './pages/Admin';

// Scroll to top on route change wrapper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Footer = () => (
  <footer className="bg-white border-t border-gray-200 py-8 mt-auto">
    <div className="max-w-7xl mx-auto px-4 text-center text-gray-400 text-sm">
      <p>&copy; {new Date().getFullYear()} MktuQuei Marketplace. Todos os direitos reservados.</p>
    </div>
  </footer>
);

const App = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans text-gray-900">
        <ScrollToTop />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ad/:id" element={<AdDetails />} />
            <Route path="/create" element={<CreateAd />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/community" element={<MktComu />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;