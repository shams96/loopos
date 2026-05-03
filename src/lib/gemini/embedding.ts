import { GoogleGenAI } from '@google/genai';

export async function generateGeminiEmbedding(text: string): Promise<number[]> {
  console.log(`[Gemini 1.5 Pro] Generating embedding via Google Gen AI SDK...`);
  
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Missing GEMINI_API_KEY environment variable.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const response = await ai.models.embedContent({
    model: 'text-embedding-004',
    contents: text,
  });

  if (!response.embeddings || response.embeddings.length === 0) {
    throw new Error("Failed to generate embedding");
  }

  // The values array contains the float numbers for the vector
  return response.embeddings[0].values || [];
}
