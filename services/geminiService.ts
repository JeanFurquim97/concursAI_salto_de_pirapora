
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateTopicContent = async (topic: string, subject: string, category: string): Promise<string> => {
  try {
    const prompt = `
      Aja como um professor especialista no assunto "${subject}".
      Forneça uma explicação completa, detalhada e aprofundada sobre o seguinte tópico: "${topic}", dentro da categoria de "${category}".
      A explicação deve ser didática, clara e abranger todos os aspectos relevantes do tema, como se fosse para alguém que está estudando para um concurso público de nivel fundamental até a 4ª serie.
      Estruture a resposta com títulos e subtítulos para facilitar a leitura. Use exemplos práticos sempre que possível.
      O público alvo são estudantes do ensino fundamental, então use uma linguagem acessível mas sem simplificar demais os conceitos importantes.
      Formate a resposta em Markdown.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating content:", error);
    return "Desculpe, ocorreu um erro ao gerar o conteúdo. Por favor, tente novamente.";
  }
};
