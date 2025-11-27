import React, { useState } from 'react';
import { useStore } from '../context/Store';
import { Facebook, Instagram, Linkedin, Globe, MapPin, ExternalLink, PlusCircle, X, CheckCircle, Send } from 'lucide-react';

const MktComu = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    location: '',
    instagram: '',
    linkedin: ''
  });

  const { communityUsers } = useStore();
  const adminPhone = "447726476953";

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Format message for WhatsApp
    const message = `
*Olá Admin! Quero entrar na comunidade MktuQuei.*

👤 *Nome:* ${formData.name}
💼 *Atuação:* ${formData.role}
📍 *Local:* ${formData.location}
📸 *Instagram:* ${formData.instagram || 'Não informado'}
🔗 *LinkedIn:* ${formData.linkedin || 'Não informado'}

_Aguardo aprovação para meu perfil aparecer na lista!_
    `.trim();

    const encodedMessage = encodeURIComponent(message);
    const whatsappLink = `https://wa.me/${adminPhone}?text=${encodedMessage}`;
    
    window.open(whatsappLink, '_blank');
    setIsModalOpen(false);
    setFormData({ name: '', role: '', location: '', instagram: '', linkedin: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 relative">
      <div className="bg-brand-600 text-white py-12 px-4 mb-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Comunidade MktComu</h1>
          <p className="text-brand-100 text-lg mb-8">
            Conecte-se com profissionais, lojas e talentos próximos a você.
          </p>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-white text-brand-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-full shadow-lg transition transform hover:scale-105 flex items-center mx-auto"
          >
            <PlusCircle className="w-5 h-5 mr-2" />
            Criar meu Perfil Profissional
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {communityUsers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {communityUsers.map((user) => (
              <div key={user.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center text-center hover:shadow-md transition group">
                <div className="relative mb-4">
                  <img 
                    src={user.avatar} 
                    alt={user.name} 
                    className="w-24 h-24 rounded-full object-cover border-4 border-gray-50 shadow-sm group-hover:border-brand-100 transition"
                  />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900">{user.name}</h3>
                <p className="text-brand-600 font-medium mb-1">{user.role || 'Membro da Comunidade'}</p>
                
                <div className="flex items-center text-gray-500 text-sm mb-4">
                  <MapPin className="w-4 h-4 mr-1" />
                  {user.location || 'Localização não informada'}
                </div>

                <div className="w-full border-t border-gray-100 pt-4 mt-auto">
                  <p className="text-xs text-gray-400 mb-3 uppercase font-semibold tracking-wider">Redes Sociais</p>
                  <div className="flex justify-center space-x-4">
                    {user.socials?.instagram && (
                      <a href={`https://instagram.com/${user.socials.instagram}`} target="_blank" rel="noreferrer" className="text-pink-600 hover:text-pink-700 transition transform hover:scale-110">
                        <Instagram className="w-6 h-6" />
                      </a>
                    )}
                    {user.socials?.facebook && (
                      <a href={`https://facebook.com/${user.socials.facebook}`} target="_blank" rel="noreferrer" className="text-blue-600 hover:text-blue-700 transition transform hover:scale-110">
                        <Facebook className="w-6 h-6" />
                      </a>
                    )}
                    {user.socials?.linkedin && (
                      <a href={`https://linkedin.com/in/${user.socials.linkedin}`} target="_blank" rel="noreferrer" className="text-blue-700 hover:text-blue-800 transition transform hover:scale-110">
                        <Linkedin className="w-6 h-6" />
                      </a>
                    )}
                    {user.socials?.website && (
                      <a href={`https://${user.socials.website}`} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-gray-800 transition transform hover:scale-110">
                        <Globe className="w-6 h-6" />
                      </a>
                    )}
                    {(!user.socials || Object.keys(user.socials).length === 0) && (
                      <span className="text-gray-400 text-sm italic">Sem redes sociais</span>
                    )}
                  </div>
                </div>
                
                <button className="mt-4 w-full py-2 px-4 rounded-lg border border-brand-200 text-brand-600 hover:bg-brand-50 font-medium text-sm flex items-center justify-center transition">
                   <ExternalLink className="w-4 h-4 mr-2" /> Ver Detalhes
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-400">
            Nenhum membro na comunidade ainda.
          </div>
        )}
      </div>

      {/* MODAL DE CADASTRO */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="bg-brand-600 px-6 py-4">
              <h2 className="text-white text-xl font-bold flex items-center">
                <CheckCircle className="w-6 h-6 mr-2" />
                Solicitar Perfil
              </h2>
              <p className="text-brand-100 text-xs mt-1">Preencha os dados para aprovação do administrador.</p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Seu Nome ou Nome do Negócio</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  placeholder="Ex: João Silva ou Loja Tech"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Atuação / Categoria</label>
                <input 
                  type="text" 
                  name="role"
                  required
                  value={formData.role}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  placeholder="Ex: Eletricista, Advogado, Vendas..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cidade / Bairro</label>
                <input 
                  type="text" 
                  name="location"
                  required
                  value={formData.location}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  placeholder="Ex: Centro, São Paulo"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Instagram (sem @)</label>
                  <input 
                    type="text" 
                    name="instagram"
                    value={formData.instagram}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                    placeholder="usuario.insta"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn (opcional)</label>
                  <input 
                    type="text" 
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                    placeholder="usuario-linkedin"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-3 rounded-xl shadow-md transition flex items-center justify-center mt-2"
              >
                <Send className="w-5 h-5 mr-2" />
                Enviar para Aprovação
              </button>
              <p className="text-xs text-center text-gray-400">
                Isso abrirá seu WhatsApp para enviar os dados ao admin.
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MktComu;