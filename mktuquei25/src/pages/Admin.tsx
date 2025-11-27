import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '../context/Store';
import { Category } from '../types';
import { uploadImage, isSupabaseConfigured } from '../services/supabaseClient';
import { 
  Trash2, PlusCircle, LayoutDashboard, Users, ShoppingBag, 
  LogOut, UploadCloud, Image as ImageIcon, Loader2, Settings,
  Database, AlertCircle, CheckCircle2
} from 'lucide-react';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'ads' | 'users'>('ads');
  const [isUploading, setIsUploading] = useState(false);
  const [showConfig, setShowConfig] = useState(false);

  // Database Config State
  const [dbConfig, setDbConfig] = useState({
    url: localStorage.getItem('VITE_SUPABASE_URL') || '',
    key: localStorage.getItem('VITE_SUPABASE_ANON_KEY') || ''
  });

  // Refs for hidden file inputs
  const adFileInputRef = useRef<HTMLInputElement>(null);
  const userFileInputRef = useRef<HTMLInputElement>(null);

  const { ads, communityUsers, createAd, deleteAd, addCommunityUser, deleteCommunityUser, refreshData } = useStore();

  // Form States
  const [adForm, setAdForm] = useState({
    title: '', category: Category.PRODUTOS, price: '', location: '', description: '', whatsapp: '', imageUrl: ''
  });
  const [userForm, setUserForm] = useState({
    name: '', role: '', location: '', instagram: '', imageUrl: ''
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'Amesmacom*2025') {
      setIsAuthenticated(true);
      refreshData(); // Refresh data on login to ensure we have latest
    } else {
      alert('Senha incorreta!');
    }
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('VITE_SUPABASE_URL', dbConfig.url);
    localStorage.setItem('VITE_SUPABASE_ANON_KEY', dbConfig.key);
    alert('Configurações salvas! A página será recarregada para conectar ao banco.');
    window.location.reload();
  };

  const handleClearConfig = () => {
    if (window.confirm('Tem certeza? Isso desconectará o banco de dados.')) {
      localStorage.removeItem('VITE_SUPABASE_URL');
      localStorage.removeItem('VITE_SUPABASE_ANON_KEY');
      window.location.reload();
    }
  };

  // --- Image Upload Handlers ---

  const handleAdImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const publicUrl = await uploadImage(file);
      setAdForm(prev => ({ ...prev, imageUrl: publicUrl }));
    } catch (error) {
      alert('Erro ao carregar imagem.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleUserImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const publicUrl = await uploadImage(file);
      setUserForm(prev => ({ ...prev, imageUrl: publicUrl }));
    } catch (error) {
      alert('Erro ao carregar imagem.');
    } finally {
      setIsUploading(false);
    }
  };

  // --- Create Handlers ---

  const handleCreateAd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adForm.imageUrl) {
      alert('Por favor, carregue uma imagem para o anúncio.');
      return;
    }

    await createAd({
      title: adForm.title,
      category: adForm.category,
      price: Number(adForm.price),
      location: adForm.location,
      description: adForm.description,
      whatsapp: adForm.whatsapp,
      images: [adForm.imageUrl]
    });
    setAdForm({ title: '', category: Category.PRODUTOS, price: '', location: '', description: '', whatsapp: '', imageUrl: '' });
    if (adFileInputRef.current) adFileInputRef.current.value = '';
    alert('Anúncio criado com sucesso!');
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userForm.imageUrl) {
      alert('Por favor, carregue uma foto para o membro.');
      return;
    }

    await addCommunityUser({
      name: userForm.name,
      email: 'user@temp.com',
      avatar: userForm.imageUrl,
      role: userForm.role,
      location: userForm.location,
      socials: { instagram: userForm.instagram }
    });
    setUserForm({ name: '', role: '', location: '', instagram: '', imageUrl: '' });
    if (userFileInputRef.current) userFileInputRef.current.value = '';
    alert('Usuário adicionado com sucesso!');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 relative">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-sm w-full relative z-10">
          <div className="flex justify-center mb-4">
             <div className="bg-brand-100 p-3 rounded-full">
               <LayoutDashboard className="w-8 h-8 text-brand-600" />
             </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">Painel Admin</h2>
          
          {/* Connection Status Badge */}
          <div className={`flex items-center justify-center mb-6 text-xs font-medium px-3 py-1 rounded-full ${isSupabaseConfigured() ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
            {isSupabaseConfigured() ? (
              <>
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Conectado à Nuvem
              </>
            ) : (
              <>
                <AlertCircle className="w-3 h-3 mr-1" />
                Modo Demonstração (Offline)
              </>
            )}
          </div>

          {!showConfig ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Senha de Acesso</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  placeholder="Digite a senha..."
                />
              </div>
              <button type="submit" className="w-full bg-brand-600 text-white font-bold py-2 rounded-lg hover:bg-brand-700 transition shadow-md">
                Entrar
              </button>
              
              <div className="pt-4 border-t border-gray-100">
                <button 
                  type="button" 
                  onClick={() => setShowConfig(true)}
                  className={`w-full flex items-center justify-center py-2 px-4 rounded-lg text-sm transition ${!isSupabaseConfigured() ? 'bg-orange-50 text-orange-600 font-bold border border-orange-200 hover:bg-orange-100 animate-pulse' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <Settings className="w-4 h-4 mr-2" />
                  {isSupabaseConfigured() ? 'Configurações de Banco' : 'CONECTAR BANCO AGORA'}
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSaveConfig} className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div className="text-center mb-4">
                 <h3 className="font-bold text-gray-800">Conexão Supabase</h3>
                 <p className="text-xs text-gray-500">Cole as chaves do seu projeto abaixo.</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Project URL</label>
                <input 
                  type="text" 
                  value={dbConfig.url}
                  onChange={(e) => setDbConfig({...dbConfig, url: e.target.value})}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded bg-gray-50 focus:ring-1 focus:ring-brand-500 focus:outline-none"
                  placeholder="https://xyz.supabase.co"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">API Key (anon / public)</label>
                <input 
                  type="text" 
                  value={dbConfig.key}
                  onChange={(e) => setDbConfig({...dbConfig, key: e.target.value})}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded bg-gray-50 focus:ring-1 focus:ring-brand-500 focus:outline-none"
                  placeholder="eyJhbGciOiJIUzI1NiIsIn..."
                  required
                />
              </div>

              <button type="submit" className="w-full bg-green-600 text-white font-bold py-2 rounded-lg hover:bg-green-700 transition shadow-sm flex items-center justify-center">
                <Database className="w-4 h-4 mr-2" />
                Salvar e Conectar
              </button>
              
              {isSupabaseConfigured() && (
                 <button 
                   type="button" 
                   onClick={handleClearConfig}
                   className="w-full text-red-500 text-xs hover:text-red-700 flex items-center justify-center"
                 >
                   Desconectar / Limpar
                 </button>
              )}

              <button 
                type="button" 
                onClick={() => setShowConfig(false)}
                className="w-full text-gray-400 text-sm hover:text-gray-600"
              >
                Voltar
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <LayoutDashboard className="h-6 w-6 text-brand-600 mr-2" />
            <h1 className="text-xl font-bold text-gray-900">Painel Administrativo</h1>
            {isSupabaseConfigured() && (
               <span className="ml-3 px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                 Online
               </span>
            )}
          </div>
          <button onClick={() => setIsAuthenticated(false)} className="text-gray-500 hover:text-red-600">
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex space-x-4 mb-8 overflow-x-auto pb-2">
          <button 
            onClick={() => setActiveTab('ads')}
            className={`px-4 py-2 rounded-lg font-medium flex items-center transition whitespace-nowrap ${activeTab === 'ads' ? 'bg-brand-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
          >
            <ShoppingBag className="w-5 h-5 mr-2" />
            Gerenciar Anúncios
          </button>
          <button 
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-lg font-medium flex items-center transition whitespace-nowrap ${activeTab === 'users' ? 'bg-brand-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
          >
            <Users className="w-5 h-5 mr-2" />
            Gerenciar Comunidade
          </button>
        </div>

        {/* --- ADS TAB --- */}
        {activeTab === 'ads' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 sticky top-24">
                <h2 className="text-lg font-bold mb-4 flex items-center">
                  <PlusCircle className="w-5 h-5 mr-2 text-green-500" />
                  Adicionar Novo Anúncio
                </h2>
                <form onSubmit={handleCreateAd} className="space-y-4">
                  <input className="w-full p-2 border rounded" placeholder="Título" value={adForm.title} onChange={e => setAdForm({...adForm, title: e.target.value})} required />
                  <select className="w-full p-2 border rounded" value={adForm.category} onChange={e => setAdForm({...adForm, category: e.target.value as Category})}>
                    {Object.values(Category).filter(c => c !== 'Todos').map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <input className="w-full p-2 border rounded" type="number" placeholder="Preço" value={adForm.price} onChange={e => setAdForm({...adForm, price: e.target.value})} required />
                  <input className="w-full p-2 border rounded" placeholder="Localização" value={adForm.location} onChange={e => setAdForm({...adForm, location: e.target.value})} required />
                  <input className="w-full p-2 border rounded" placeholder="WhatsApp (somente números)" value={adForm.whatsapp} onChange={e => setAdForm({...adForm, whatsapp: e.target.value})} />
                  
                  {/* Upload Button */}
                  <div>
                    <input 
                      type="file" 
                      accept="image/*" 
                      ref={adFileInputRef}
                      className="hidden" 
                      onChange={handleAdImageUpload} 
                    />
                    <button 
                      type="button"
                      onClick={() => adFileInputRef.current?.click()}
                      disabled={isUploading}
                      className="w-full border-2 border-dashed border-gray-300 bg-gray-50 text-gray-600 p-4 rounded-lg flex flex-col items-center justify-center hover:bg-gray-100 transition"
                    >
                      {isUploading ? (
                        <Loader2 className="w-6 h-6 animate-spin text-brand-600" />
                      ) : adForm.imageUrl ? (
                        <>
                          <img src={adForm.imageUrl} alt="Preview" className="h-20 w-auto object-cover rounded mb-2" />
                          <span className="text-xs text-green-600 font-bold">Imagem Carregada! Clique para trocar.</span>
                        </>
                      ) : (
                        <>
                           <UploadCloud className="w-6 h-6 mb-1" />
                           <span className="text-sm">Carregar Foto do Anúncio</span>
                        </>
                      )}
                    </button>
                  </div>

                  <textarea className="w-full p-2 border rounded" placeholder="Descrição" rows={3} value={adForm.description} onChange={e => setAdForm({...adForm, description: e.target.value})} required />
                  <button type="submit" disabled={isUploading} className="w-full bg-brand-600 text-white py-2 rounded hover:bg-brand-700 disabled:opacity-50">Salvar Anúncio</button>
                </form>
              </div>
            </div>

            {/* List */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Anúncio</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Preço</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {ads.map((ad) => (
                      <tr key={ad.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <img className="h-10 w-10 rounded object-cover bg-gray-100" src={ad.images[0]} alt="" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900 truncate max-w-[150px] sm:max-w-xs">{ad.title}</div>
                              <div className="text-sm text-gray-500">{ad.category}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden sm:table-cell">
                          {ad.price === 0 ? 'A combinar' : `R$ ${ad.price}`}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button onClick={() => deleteAd(ad.id)} className="text-red-600 hover:text-red-900 bg-red-50 p-2 rounded-full transition">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* --- USERS TAB --- */}
        {activeTab === 'users' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 sticky top-24">
                <h2 className="text-lg font-bold mb-4 flex items-center">
                  <PlusCircle className="w-5 h-5 mr-2 text-green-500" />
                  Adicionar Membro
                </h2>
                <form onSubmit={handleCreateUser} className="space-y-4">
                  <input className="w-full p-2 border rounded" placeholder="Nome Completo / Negócio" value={userForm.name} onChange={e => setUserForm({...userForm, name: e.target.value})} required />
                  <input className="w-full p-2 border rounded" placeholder="Função / Cargo" value={userForm.role} onChange={e => setUserForm({...userForm, role: e.target.value})} required />
                  <input className="w-full p-2 border rounded" placeholder="Localização" value={userForm.location} onChange={e => setUserForm({...userForm, location: e.target.value})} required />
                  <input className="w-full p-2 border rounded" placeholder="Usuário Instagram (sem @)" value={userForm.instagram} onChange={e => setUserForm({...userForm, instagram: e.target.value})} />
                  
                  {/* Upload Button */}
                  <div>
                    <input 
                      type="file" 
                      accept="image/*" 
                      ref={userFileInputRef}
                      className="hidden" 
                      onChange={handleUserImageUpload} 
                    />
                    <button 
                      type="button"
                      onClick={() => userFileInputRef.current?.click()}
                      disabled={isUploading}
                      className="w-full border-2 border-dashed border-gray-300 bg-gray-50 text-gray-600 p-4 rounded-lg flex flex-col items-center justify-center hover:bg-gray-100 transition"
                    >
                      {isUploading ? (
                        <Loader2 className="w-6 h-6 animate-spin text-brand-600" />
                      ) : userForm.imageUrl ? (
                        <>
                          <img src={userForm.imageUrl} alt="Preview" className="h-20 w-20 rounded-full object-cover mb-2" />
                          <span className="text-xs text-green-600 font-bold">Foto Carregada!</span>
                        </>
                      ) : (
                        <>
                           <ImageIcon className="w-6 h-6 mb-1" />
                           <span className="text-sm">Carregar Foto de Perfil</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button type="submit" disabled={isUploading} className="w-full bg-brand-600 text-white py-2 rounded hover:bg-brand-700 disabled:opacity-50">Salvar Membro</button>
                </form>
              </div>
            </div>

            {/* List */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Membro</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Atuação</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {communityUsers.map((u) => (
                      <tr key={u.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <img className="h-10 w-10 rounded-full object-cover bg-gray-100" src={u.avatar} alt="" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{u.name}</div>
                              <div className="text-sm text-gray-500 truncate max-w-[100px]">{u.location}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {u.role}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button onClick={() => deleteCommunityUser(u.id)} className="text-red-600 hover:text-red-900 bg-red-50 p-2 rounded-full transition">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default Admin;