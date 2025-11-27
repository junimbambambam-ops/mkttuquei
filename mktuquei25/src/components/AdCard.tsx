import React from 'react';
import { Heart, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Ad } from '../types';
import { useStore } from '../context/Store';

interface AdCardProps {
  ad: Ad;
}

const AdCard: React.FC<AdCardProps> = ({ ad }) => {
  const { favorites, toggleFavorite } = useStore();
  const isFavorite = favorites.includes(ad.id);

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(ad.id);
  };

  const formatCurrency = (val: number) => {
    if (val === 0) return 'Sob Consulta';
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  return (
    <Link to={`/ad/${ad.id}`} className="group bg-white rounded-xl shadow-sm hover:shadow-md transition duration-200 border border-gray-100 overflow-hidden flex flex-col h-full">
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img 
          src={ad.images[0]} 
          alt={ad.title} 
          className="object-cover w-full h-full group-hover:scale-105 transition duration-500"
          loading="lazy"
        />
        <button 
          onClick={handleFavorite}
          className="absolute top-2 right-2 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition"
        >
          <Heart className={`h-5 w-5 ${isFavorite ? 'text-red-500 fill-current' : 'text-gray-500'}`} />
        </button>
        {ad.isSold && (
           <div className="absolute bottom-0 left-0 right-0 bg-gray-900/70 text-white text-center text-xs py-1 font-bold uppercase tracking-wider">
             Vendido
           </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
           <h3 className="text-gray-900 font-medium text-sm line-clamp-2 leading-tight group-hover:text-brand-600 transition">
             {ad.title}
           </h3>
        </div>
        
        <p className="text-lg font-bold text-gray-900 mb-1">
          {formatCurrency(ad.price)}
        </p>

        <div className="mt-auto flex items-center text-gray-500 text-xs">
          <MapPin className="h-3 w-3 mr-1" />
          <span className="truncate">{ad.location}</span>
        </div>
        
        <div className="mt-2 text-xs text-gray-400">
          Publicado em {new Date(ad.createdAt).toLocaleDateString('pt-BR')}
        </div>
      </div>
    </Link>
  );
};

export default AdCard;