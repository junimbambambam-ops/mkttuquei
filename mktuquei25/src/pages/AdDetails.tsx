import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../context/Store';
import { MapPin, Share2, Heart, MessageCircle, AlertTriangle, ArrowLeft, User, Tag, Map as MapIcon } from 'lucide-react';

const AdDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { ads, toggleFavorite, favorites } = useStore();
  const [activeImage, setActiveImage] = useState(0);

  const ad = ads.find(a => a.id === id);
  const isFavorite = ad ? favorites.includes(ad.id) : false;

  if (!ad) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col">
        <h2 className="text-2xl font-bold text-gray-800">Anúncio não encontrado</h2>
        <Link to="/" className="mt-4 text-brand-600 hover:underline">Voltar para o início</Link>
      </div>
    );
  }

  const formatCurrency = (val: number) => {
    if (val === 0) return 'Sob Consulta / A Combinar';
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  const sellerWhatsappLink = ad.whatsapp 
    ? `https://wa.me/${ad.whatsapp}?text=Olá, vi seu anúncio "${ad.title}" no MktuQuei.`
    : '#';

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Breadcrumb / Back */}
        <div className="mb-4">
          <Link to="/" className="inline-flex items-center text-gray-500 hover:text-brand-600 transition">
            <ArrowLeft className="h-4 w-4 mr-1" /> Voltar
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left: Images */}
          <div className="space-y-4">
            <div className="aspect-[4/3] w-full bg-gray-100 rounded-2xl overflow-hidden shadow-sm relative">
              <img 
                src={ad.images[activeImage]} 
                alt={ad.title} 
                className="w-full h-full object-cover"
              />
              {ad.isSold && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="text-white text-3xl font-bold uppercase tracking-widest border-4 border-white px-6 py-2">Vendido</span>
                </div>
              )}
            </div>
            {ad.images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto pb-2">
                {ad.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition ${activeImage === idx ? 'border-brand-600' : 'border-transparent'}`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
            
            {/* Map Placeholder */}
            <div className="mt-6">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                <MapIcon className="w-5 h-5 mr-2 text-brand-600" />
                Localização Aproximada
              </h3>
              <div className="w-full h-48 bg-gray-200 rounded-xl flex flex-col items-center justify-center text-gray-500 border border-gray-300">
                 <MapPin className="w-8 h-8 mb-2 text-gray-400" />
                 <span className="text-sm font-medium">{ad.location}</span>
                 <span className="text-xs mt-1 text-gray-400">(Mapa interativo em breve)</span>
              </div>
            </div>
          </div>

          {/* Right: Info */}
          <div>
            <div className="flex justify-between items-start">
              <div className="flex items-center text-sm font-medium text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
                <Tag className="w-3 h-3 mr-1" />
                {ad.category}
              </div>
              <div className="flex space-x-2">
                 <button 
                    onClick={() => toggleFavorite(ad.id)}
                    className={`p-2 rounded-full border ${isFavorite ? 'border-red-100 bg-red-50 text-red-500' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}
                 >
                   <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
                 </button>
                 <button className="p-2 rounded-full border border-gray-200 text-gray-500 hover:bg-gray-50">
                   <Share2 className="h-5 w-5" />
                 </button>
              </div>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mt-4 leading-tight">
              {ad.title}
            </h1>
            
            <p className="text-4xl font-bold text-brand-700 mt-4">
              {formatCurrency(ad.price)}
            </p>
            
            <div className="flex flex-col space-y-2 mt-4 text-gray-600 text-sm bg-gray-50 p-4 rounded-lg">
               <div className="flex items-start">
                  <MapPin className="h-5 w-5 mr-2 flex-shrink-0 text-brand-600" />
                  <span className="font-medium">{ad.location}</span>
               </div>
               <div className="flex items-center">
                  <span className="h-5 w-5 mr-2 flex items-center justify-center text-xs font-bold text-brand-600 border border-brand-600 rounded-full">i</span>
                  <span>Nicho: {ad.category}</span>
               </div>
               <div className="flex items-center text-gray-400 text-xs pl-7">
                  Publicado em {new Date(ad.createdAt).toLocaleDateString('pt-BR')}
               </div>
            </div>

            <div className="my-8 border-t border-b border-gray-100 py-6">
               <h3 className="font-semibold text-gray-900 mb-2">Descrição</h3>
               <p className="text-gray-600 leading-relaxed whitespace-pre-line text-lg">
                 {ad.description}
               </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col space-y-3">
               <a 
                 href={sellerWhatsappLink}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-4 px-6 rounded-lg shadow-sm flex items-center justify-center transition transform active:scale-95"
               >
                 <MessageCircle className="h-6 w-6 mr-2" />
                 Falar com o anunciante no WhatsApp
               </a>
               
               <button className="w-full bg-white border border-gray-300 text-gray-700 font-medium py-3 px-6 rounded-lg hover:bg-gray-50 flex items-center justify-center transition">
                 <AlertTriangle className="h-5 w-5 mr-2" />
                 Denunciar anúncio
               </button>
            </div>
            
            {/* Safety Tips */}
            <div className="mt-8 text-xs text-gray-400">
               <p className="mb-1 font-bold">Dicas de Segurança:</p>
               <ul className="list-disc pl-4 space-y-1">
                 <li>Nunca faça pagamentos antecipados (pix, depósito).</li>
                 <li>Prefira encontrar em locais públicos e movimentados.</li>
                 <li>Teste o produto antes de finalizar a compra.</li>
               </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdDetails;
