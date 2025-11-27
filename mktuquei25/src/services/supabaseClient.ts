import { createClient } from '@supabase/supabase-js';

// Função auxiliar para pegar variável do .env ou do LocalStorage
const getEnvVar = (key: string) => {
  // Tenta pegar do ambiente (build/deploy)
  const envVal = (import.meta as any).env?.[key];
  if (envVal) return envVal;
  
  // Se não tiver, tenta pegar do armazenamento local (configurado via UI)
  if (typeof window !== 'undefined') {
    return localStorage.getItem(key);
  }
  return null;
};

const supabaseUrl = getEnvVar('VITE_SUPABASE_URL');
const supabaseKey = getEnvVar('VITE_SUPABASE_ANON_KEY');

export const supabase = (supabaseUrl && supabaseKey) 
  ? createClient(supabaseUrl, supabaseKey) 
  : null;

export const isSupabaseConfigured = () => !!supabase;

/**
 * Faz upload de uma imagem.
 * Se o Supabase estiver configurado, sobe para o Storage 'images'.
 * Se não, converte para Base64 (apenas para teste local temporário).
 */
export const uploadImage = async (file: File): Promise<string> => {
  if (isSupabaseConfigured() && supabase) {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      // Upload para o bucket 'images'
      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      // Pegar URL pública
      const { data } = supabase.storage
        .from('images')
        .getPublicUrl(filePath);

      return data.publicUrl;
    } catch (error) {
      console.error('Erro no upload:', error);
      alert('Erro ao subir imagem para o Supabase. Verifique se o Bucket "images" existe e é Público.');
      throw error;
    }
  } else {
    // Fallback Local (Base64) para quando não tiver banco configurado
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  }
};