import React, { useState } from 'react';
import { useStore } from '../context/Store';
import AdCard from '../components/AdCard';
import { User, Settings, LogOut, Package, Heart } from 'lucide-react';

const Profile = () => {
  const { user, ads, favorites, deleteAd } = useStore();
  const [activeTab, setActiveTab] = useState<'my_ads' | 'favorites'>('my_ads');

  const myAds = ads.filter(ad => ad.userId === user.id);
  const favoriteAds = ads.filter(ad => favorites.includes(ad.id));

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Profile Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
           <div className="flex flex-col md:flex-row items-center md:space-x-6">
              <div className="relative">
                 <img 
                   src={user.avatar} 
                   alt={user.name} 
                   className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                 />
                 <div className="absolute bottom-0 right-0 bg-brand-500 p-1.5 rounded-full border-2 border-white">
                    <Settings className="w-4 h-4 text-white" />
                 </div>
              </div>
              <div className="mt-4 md:mt-0 text-center md:text-left">
                 <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
                 <p className="text-gray-500">{user.email}</p>
                 <div className="mt-2 flex items-center justify-center md:justify-start space-x-4 text-sm text-gray-500">
                    <span>Membro desde {new Date(user.joinedAt).getFullYear()}</span>
                    <span>•</span>
                    <span>{myAds.length} Anúncios ativos</span>
                 </div>
              </div>
              <div className="mt-6 md:mt-0 md:ml-auto">
                 <button className="flex items-center text-gray-600 hover:text-red-600 transition text-sm font-medium">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sair
                 </button>
              </div>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Tabs */}
        <div className="flex space-x-6 border-b border-gray-200 mb-6">
           <button
             onClick={() => setActiveTab('my_ads')}
             className={`pb-3 text-sm font-medium border-b-2 transition ${activeTab === 'my_ads' ? 'border-brand-600 text-brand-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
           >
             <div className="flex items-center">
                <Package className="w-4 h-4 mr-2" />
                Meus Anúncios
             </div>
           </button>
           <button
             onClick={() => setActiveTab('favorites')}
             className={`pb-3 text-sm font-medium border-b-2 transition ${activeTab === 'favorites' ? 'border-brand-600 text-brand-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
           >
             <div className="flex items-center">
                <Heart className="w-4 h-4 mr-2" />
                Favoritos
             </div>
           </button>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
           {activeTab === 'my_ads' && (
              <>
                {myAds.length > 0 ? myAds.map(ad => (
                  <div key={ad.id} className="relative group">
                    <AdCard ad={ad} />
                    <button 
                      onClick={(e) => {
                         e.preventDefault();
                         deleteAd(ad.id);
                      }}
                      className="absolute top-2 right-2 bg-red-100 text-red-600 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition"
                      title="Excluir"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                )) : (
                  <div className="col-span-full py-12 text-center text-gray-400">
                     Você ainda não tem anúncios publicados.
                  </div>
                )}
              </>
           )}

           {activeTab === 'favorites' && (
             <>
               {favoriteAds.length > 0 ? favoriteAds.map(ad => (
                 <AdCard key={ad.id} ad={ad} />
               )) : (
                 <div className="col-span-full py-12 text-center text-gray-400">
                    Nenhum favorito ainda.
                 </div>
               )}
             </>
           )}
        </div>

      </div>
    </div>
  );
};

export default Profile;