export enum Category {
  TODOS = 'Todos',
  PRODUTOS = 'Produtos',
  SERVICOS = 'Serviços',
  AUTONOMOS = 'Autônomos',
  PROFISSIONAIS = 'Profissionais',
  LOJAS = 'Lojas',
  EMPREGO = 'Empregos',
  IMOVEIS = 'Imóveis',
  VEICULOS = 'Veículos'
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  joinedAt: string;
  phone?: string;
  role?: string; // e.g., "Eletricista", "Loja de Roupas"
  location?: string;
  socials?: {
    instagram?: string;
    linkedin?: string;
    facebook?: string;
    website?: string;
  };
}

export interface Ad {
  id: string;
  userId: string;
  title: string;
  description: string;
  price: number;
  category: Category;
  location: string;
  images: string[];
  createdAt: string;
  isSold: boolean;
  whatsapp?: string;
}

export interface ChatPreview {
  id: string;
  partnerName: string;
  partnerAvatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
}