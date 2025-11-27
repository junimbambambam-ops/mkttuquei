import React from 'react';
import { MOCK_CHATS } from '../constants';
import { Send, Image as ImageIcon, MoreVertical } from 'lucide-react';

const Chat = () => {
  // Mock active chat
  const activeChat = MOCK_CHATS[0];

  return (
    <div className="h-[calc(100vh-64px)] bg-white flex">
      {/* Sidebar List */}
      <div className="w-full md:w-80 border-r border-gray-200 flex flex-col">
         <div className="p-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-800">Mensagens</h2>
         </div>
         <div className="flex-1 overflow-y-auto">
            {MOCK_CHATS.map(chat => (
               <div key={chat.id} className={`p-4 flex items-center hover:bg-gray-50 cursor-pointer border-b border-gray-100 ${chat.id === activeChat.id ? 'bg-brand-50' : ''}`}>
                  <img src={chat.partnerAvatar} alt={chat.partnerName} className="w-12 h-12 rounded-full object-cover mr-3" />
                  <div className="flex-1 min-w-0">
                     <div className="flex justify-between items-baseline mb-1">
                        <h3 className="text-sm font-semibold text-gray-900 truncate">{chat.partnerName}</h3>
                        <span className="text-xs text-gray-400">{chat.timestamp}</span>
                     </div>
                     <p className={`text-sm truncate ${chat.unread > 0 ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
                        {chat.lastMessage}
                     </p>
                  </div>
                  {chat.unread > 0 && (
                     <div className="ml-2 w-2 h-2 bg-brand-500 rounded-full"></div>
                  )}
               </div>
            ))}
         </div>
      </div>

      {/* Chat Window - Hidden on mobile if viewing list, but simplified here */}
      <div className="hidden md:flex flex-1 flex-col bg-gray-50">
         
         {/* Chat Header */}
         <div className="bg-white p-4 border-b border-gray-200 flex justify-between items-center shadow-sm">
            <div className="flex items-center">
               <img src={activeChat.partnerAvatar} alt="User" className="w-10 h-10 rounded-full mr-3" />
               <div>
                  <h3 className="font-bold text-gray-900">{activeChat.partnerName}</h3>
                  <p className="text-xs text-green-500 flex items-center">● Online agora</p>
               </div>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
               <MoreVertical className="w-5 h-5" />
            </button>
         </div>

         {/* Messages Area */}
         <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Incoming */}
            <div className="flex justify-start">
               <div className="bg-white text-gray-800 rounded-br-2xl rounded-tr-2xl rounded-bl-2xl p-3 shadow-sm max-w-xs md:max-w-md border border-gray-100">
                  <p className="text-sm">Olá, o iPhone ainda está disponível?</p>
                  <span className="text-[10px] text-gray-400 block text-right mt-1">14:28</span>
               </div>
            </div>

            {/* Outgoing */}
            <div className="flex justify-end">
               <div className="bg-brand-600 text-white rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl p-3 shadow-md max-w-xs md:max-w-md">
                  <p className="text-sm">Oi Maria! Sim, ainda está disponível. Tem interesse?</p>
                  <span className="text-[10px] text-brand-100 block text-right mt-1">14:30</span>
               </div>
            </div>
         </div>

         {/* Input Area */}
         <div className="bg-white p-4 border-t border-gray-200">
            <div className="flex items-center bg-gray-50 rounded-full px-4 py-2 border border-gray-200 focus-within:ring-2 focus-within:ring-brand-500 focus-within:border-transparent transition">
               <button className="text-gray-400 hover:text-gray-600 mr-2">
                  <ImageIcon className="w-5 h-5" />
               </button>
               <input 
                  type="text" 
                  className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2" 
                  placeholder="Digite sua mensagem..."
               />
               <button className="bg-brand-600 text-white p-2 rounded-full hover:bg-brand-700 transition">
                  <Send className="w-4 h-4" />
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Chat;