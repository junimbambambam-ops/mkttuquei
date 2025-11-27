import React from 'react';
import { Search, PlusCircle, Users, Menu, LayoutGrid, Lock } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../context/Store';

const Navbar = () => {
  const { searchQuery, setSearchQuery } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const scrollToCategories = () => {
    if (!isHome) {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById('categories-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById('categories-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center">
             <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center mr-2">
                <span className="text-white font-bold text-xl">M</span>
             </div>
             <span className="text-xl font-bold text-gray-900 tracking-tight">MktuQuei</span>
          </Link>

          {/* Desktop Search - Only on Home */}
          <div className="hidden md:flex flex-1 items-center justify-center px-8">
            {isHome && (
              <div className="relative w-full max-w-lg">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-full leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 sm:text-sm transition duration-150 ease-in-out"
                  placeholder="Busque por produtos, serviços, lojas..."
                />
              </div>
            )}
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <button 
              onClick={scrollToCategories}
              className="text-gray-600 hover:text-brand-600 transition flex flex-col items-center"
            >
              <LayoutGrid className="h-6 w-6" />
              <span className="text-xs mt-1">Categorias</span>
            </button>
            <Link to="/community" className="text-gray-600 hover:text-brand-600 transition flex flex-col items-center">
              <Users className="h-6 w-6" />
              <span className="text-xs mt-1">MktComu</span>
            </Link>
            
            {/* Link Admin Desktop */}
            <Link to="/admin" className="text-gray-400 hover:text-gray-900 transition flex flex-col items-center" title="Acesso Admin">
              <Lock className="h-6 w-6" />
              <span className="text-xs mt-1">Admin</span>
            </Link>

            <Link 
              to="/create" 
              className="relative bg-brand-600 hover:bg-brand-700 text-white px-5 py-2 rounded-full font-medium transition shadow-md flex items-center group overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
              <PlusCircle className="h-5 w-5 mr-2 relative z-10 animate-bounce" />
              <span className="relative z-10">Anunciar</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <Link to="/admin" className="text-gray-400 mr-4">
              <Lock className="h-5 w-5" />
            </Link>
            <Link to="/create" className="text-brand-600 mr-4 animate-pulse">
               <PlusCircle className="h-7 w-7" />
            </Link>
            <button className="text-gray-600 hover:text-gray-900 focus:outline-none">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Search Bar (if on home) */}
      {isHome && (
        <div className="md:hidden px-4 pb-3">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-500 sm:text-sm"
              placeholder="Buscar..."
            />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;