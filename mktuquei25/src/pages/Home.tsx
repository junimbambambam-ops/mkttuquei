import React from 'react';
import { useStore } from '../context/Store';
import { Category } from '../types';
import AdCard from '../components/AdCard';
import { 
  Filter, Sparkles, ShoppingBag, Wrench, UserCircle, 
  Briefcase, Store, Home as HomeIcon, Car
} from 'lucide-react';

const Home = () => {
  const { ads, searchQuery, selectedCategory, setSelectedCategory } = useStore();

  const filteredAds = ads.filter(ad => {
    const matchesSearch = ad.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ad.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || ad.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case Category.PRODUTOS: return <ShoppingBag className="w-4 h-4 mr-2" />;
      case Category.SERVICOS: return <Wrench className="w-4 h-4 mr-2" />;
      case Category.AUTONOMOS: return <UserCircle className="w-4 h-4 mr-2" />;
      case Category.PROFISSIONAIS: return <Briefcase className="w-4 h-4 mr-2" />;
      case Category.LOJAS: return <Store className="w-4 h-4 mr-2" />;
      case Category.EMPREGO: return <Briefcase className="w-4 h-4 mr-2" />;
      case Category.IMOVEIS: return <HomeIcon className="w-4 h-4 mr-2" />;
      case Category.VEICULOS: return <Car className="w-4 h-4 mr-2" />;
      default: return null;
    }
  };

  const categories = ['Todos', ...Object.values(Category).filter(c => c !== 'Todos')];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      
      {/* Hero / Welcome */}
      {!searchQuery && selectedCategory === 'Todos' && (
        <div className="bg-gradient-to-r from-brand-600 to-brand-700 text-white py-12 px-4 mb-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Bem-vindo ao MktuQuei</h1>
            <p className="text-brand-100 text-lg">Encontre profissionais, lojas, produtos e oportunidades.</p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        {/* Filters */}
        <div id="categories-section" className="flex items-center space-x-2 overflow-x-auto pb-4 scrollbar-hide mb-6">
           <div className="flex items-center pr-4 text-gray-500">
             <Filter className="h-5 w-5 mr-1" />
             <span className="text-sm font-medium">Categorias</span>
           </div>
           {categories.map((cat) => (
             <button
               key={cat}
               onClick={() => setSelectedCategory(cat as Category | 'Todos')}
               className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition flex items-center ${
                 selectedCategory === cat 
                   ? 'bg-brand-600 text-white shadow-md' 
                   : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
               }`}
             >
               {getCategoryIcon(cat)}
               {cat}
             </button>
           ))}
        </div>

        {/* Stats */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800">
            {searchQuery ? `Resultados para "${searchQuery}"` : 'Anúncios em Destaque'}
          </h2>
          <span className="text-sm text-gray-500">{filteredAds.length} encontrados</span>
        </div>

        {/* Grid */}
        {filteredAds.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {filteredAds.map(ad => (
              <AdCard key={ad.id} ad={ad} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-lg border border-dashed border-gray-300">
            <Sparkles className="h-12 w-12 text-gray-300 mb-3" />
            <p className="text-gray-500 font-medium">Nenhum anúncio encontrado.</p>
            <button 
              onClick={() => {
                setSelectedCategory('Todos');
                // clear search in store is handled by navbar, but we can reset logic here if needed
              }}
              className="mt-2 text-brand-600 hover:text-brand-700 text-sm font-medium"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
