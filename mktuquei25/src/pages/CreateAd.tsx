import React, { useState } from 'react';
import { MessageCircle, CheckCircle, Store, ShieldCheck, Send, Camera } from 'lucide-react';
import { Category } from '../types';

const CreateAd = () => {
  const adminPhone = "447726476953";
  const [formData, setFormData] = useState({
    title: '',
    category: Category.PRODUTOS,
    price: '',
    description: '',
    location: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `
*👋 Olá Admin! Quero criar um anúncio no MktuQuei.*

📝 *Título:* ${formData.title}
📂 *Categoria:* ${formData.category}
💰 *Preço:* R$ ${formData.price}
📍 *Local:* ${formData.location}

📄 *Descrição:*
${formData.description}

_Estou enviando as fotos em seguida!_
    `.trim();

    const encodedMessage = encodeURIComponent(message);
    const whatsappLink = `https://wa.me/${adminPhone}?text=${encodedMessage}`;
    
    window.open(whatsappLink, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          
          <div className="bg-brand-600 px-6 py-8 text-center">
            <Store className="mx-auto h-12 w-12 text-white mb-3" />
            <h1 className="text-3xl font-bold text-white">Criar Anúncio</h1>
            <p className="text-brand-100 mt-2">Preencha os dados abaixo para enviar sua solicitação de anúncio.</p>
          </div>

          <div className="p-6 md:p-8">
            <div className="mb-8 p-4 bg-blue-50 text-blue-800 rounded-lg text-sm border border-blue-100 flex items-start">
               <ShieldCheck className="h-5 w-5 mr-2 flex-shrink-0" />
               <p>
                 Para garantir a segurança, todos os anúncios passam por aprovação. Ao clicar em "Enviar", você será redirecionado para o WhatsApp do administrador para finalizar a publicação.
               </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Título */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">O que você está anunciando?</label>
                <input 
                  type="text" 
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  placeholder="Ex: iPhone 12, Eletricista 24h, Vaga de Vendedor..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Categoria */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                  <select 
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none bg-white"
                  >
                    {Object.values(Category).filter(c => c !== 'Todos').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Preço */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preço (R$) <span className="text-gray-400 text-xs font-normal">(Use 0 para 'A combinar')</span></label>
                  <input 
                    type="number" 
                    name="price"
                    required
                    value={formData.price}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                    placeholder="0,00"
                  />
                </div>
              </div>

              {/* Localização */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Localização (Bairro / Cidade)</label>
                <div className="relative">
                  <input 
                    type="text" 
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none pl-10"
                    placeholder="Ex: Centro, São Paulo"
                  />
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                     <Store className="h-5 w-5 text-gray-400" />
                  </div>
                </div>
              </div>

              {/* Descrição */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descrição Detalhada</label>
                <textarea 
                  name="description"
                  required
                  rows={4}
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  placeholder="Conte mais sobre o produto, serviço ou vaga. Inclua detalhes importantes..."
                />
              </div>

              {/* Placeholder Fotos */}
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center bg-gray-50">
                 <Camera className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                 <p className="text-sm text-gray-500 font-medium">Fotos do Anúncio</p>
                 <p className="text-xs text-gray-400 mt-1">Você enviará as fotos diretamente pelo chat do WhatsApp após clicar em enviar.</p>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-4 rounded-xl shadow-md transition flex items-center justify-center transform hover:scale-[1.02]"
              >
                <Send className="w-6 h-6 mr-2" />
                Enviar Solicitação via WhatsApp
              </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAd;