import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Ad, User, Category } from '../types';
import { MOCK_ADS, MOCK_USERS, CURRENT_USER } from '../constants';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient';

interface StoreContextType {
  user: User;
  ads: Ad[];
  communityUsers: User[];
  favorites: string[]; // Ad IDs
  searchQuery: string;
  selectedCategory: Category | 'Todos';
  
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (cat: Category | 'Todos') => void;
  toggleFavorite: (adId: string) => void;
  createAd: (ad: Omit<Ad, 'id' | 'userId' | 'createdAt' | 'isSold'>) => Promise<void>;
  deleteAd: (id: string) => Promise<void>;
  
  // Community / Admin Functions
  addCommunityUser: (userData: Omit<User, 'id' | 'joinedAt'>) => Promise<void>;
  deleteCommunityUser: (id: string) => Promise<void>;
  refreshData: () => Promise<void>;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children?: ReactNode }) => {
  const [user] = useState<User>(CURRENT_USER);
  const [ads, setAds] = useState<Ad[]>(MOCK_ADS);
  const [communityUsers, setCommunityUsers] = useState<User[]>(MOCK_USERS);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Todos'>('Todos');

  // Load data from Supabase on mount
  const refreshData = async () => {
    if (!isSupabaseConfigured() || !supabase) {
      console.log('Supabase não configurado. Usando dados mockados.');
      return;
    }

    try {
      // Fetch Ads
      const { data: adsData, error: adsError } = await supabase
        .from('ads')
        .select('*')
        .order('created_at', { ascending: false });

      if (adsError) throw adsError;
      
      if (adsData && adsData.length > 0) {
        // Map DB fields to Frontend types if necessary (snake_case to camelCase)
        const mappedAds: Ad[] = adsData.map((item: any) => ({
          id: item.id,
          userId: item.user_id || 'admin',
          title: item.title,
          description: item.description,
          price: item.price,
          category: item.category,
          location: item.location,
          images: item.images || [],
          createdAt: item.created_at,
          isSold: item.is_sold,
          whatsapp: item.whatsapp
        }));
        setAds(mappedAds);
      }

      // Fetch Users
      const { data: usersData, error: usersError } = await supabase
        .from('users')
        .select('*')
        .order('joined_at', { ascending: false });

      if (usersError) throw usersError;

      if (usersData && usersData.length > 0) {
        const mappedUsers: User[] = usersData.map((item: any) => ({
          id: item.id,
          name: item.name,
          email: item.email,
          avatar: item.avatar,
          joinedAt: item.joined_at,
          role: item.role,
          location: item.location,
          socials: item.socials
        }));
        setCommunityUsers(mappedUsers);
      }

    } catch (error) {
      console.error('Erro ao buscar dados do Supabase:', error);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  const toggleFavorite = (adId: string) => {
    setFavorites(prev => 
      prev.includes(adId) ? prev.filter(id => id !== adId) : [...prev, adId]
    );
  };

  const createAd = async (newAdData: Omit<Ad, 'id' | 'userId' | 'createdAt' | 'isSold'>) => {
    if (isSupabaseConfigured() && supabase) {
      // Save to DB
      const { error } = await supabase.from('ads').insert([{
        title: newAdData.title,
        description: newAdData.description,
        price: newAdData.price,
        category: newAdData.category,
        location: newAdData.location,
        images: newAdData.images,
        whatsapp: newAdData.whatsapp,
        user_id: user.id,
        is_sold: false
      }]);
      
      if (error) {
        console.error('Erro ao salvar anúncio:', error);
        alert('Erro ao salvar no banco de dados.');
        return;
      }
      await refreshData();
    } else {
      // Local Mock Fallback
      const newAd: Ad = {
        ...newAdData,
        id: Math.random().toString(36).substring(2, 11),
        userId: user.id,
        createdAt: new Date().toISOString(),
        isSold: false
      };
      setAds(prev => [newAd, ...prev]);
    }
  };

  const deleteAd = async (id: string) => {
    if (isSupabaseConfigured() && supabase) {
      const { error } = await supabase.from('ads').delete().eq('id', id);
      if (error) {
        console.error('Erro ao deletar:', error);
        return;
      }
      await refreshData();
    } else {
      setAds(prev => prev.filter(ad => ad.id !== id));
    }
  };

  // --- Community Functions ---

  const addCommunityUser = async (userData: Omit<User, 'id' | 'joinedAt'>) => {
    if (isSupabaseConfigured() && supabase) {
      const { error } = await supabase.from('users').insert([{
        name: userData.name,
        email: userData.email,
        avatar: userData.avatar,
        role: userData.role,
        location: userData.location,
        socials: userData.socials
      }]);
      if (error) {
        console.error('Erro ao criar usuário:', error);
        return;
      }
      await refreshData();
    } else {
      const newUser: User = {
        ...userData,
        id: Math.random().toString(36).substring(2, 9),
        joinedAt: new Date().toISOString()
      };
      setCommunityUsers(prev => [newUser, ...prev]);
    }
  };

  const deleteCommunityUser = async (id: string) => {
    if (isSupabaseConfigured() && supabase) {
      const { error } = await supabase.from('users').delete().eq('id', id);
      if (error) {
        console.error('Erro ao deletar usuário:', error);
        return;
      }
      await refreshData();
    } else {
      setCommunityUsers(prev => prev.filter(u => u.id !== id));
    }
  };

  return (
    <StoreContext.Provider value={{
      user,
      ads,
      communityUsers,
      favorites,
      searchQuery,
      selectedCategory,
      setSearchQuery,
      setSelectedCategory,
      toggleFavorite,
      createAd,
      deleteAd,
      addCommunityUser,
      deleteCommunityUser,
      refreshData
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};