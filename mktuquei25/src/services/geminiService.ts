import { GoogleGenAI } from "@google/genai";

export const generateAdDescription = async (title: string, category: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
      Atue como um especialista em marketing e copywriting para marketplaces (como OLX, Mercado Livre).
      Escreva uma descrição de venda atraente, curta e persuasiva (máximo 100 palavras) para um produto com o seguinte título: "${title}".
      Categoria: ${category}.
      Use emojis moderadamente. Foque nos benefícios.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Ocorreu um erro ao gerar a descrição. Tente novamente.";
  }
};