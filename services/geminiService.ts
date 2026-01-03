
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getMenuRecommendation = async (corporateCulture: string, preferences: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest a curated Bengali corporate lunch menu for a US company with this culture: "${corporateCulture}". The employees prefer: "${preferences}". 
      Explain why these choices work for a US palette while maintaining 100% authenticity. Categorize into Vegan, Veg, and Non-Veg.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            menuTitle: { type: Type.STRING },
            reasoning: { type: Type.STRING },
            veganOptions: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING } 
            },
            vegOptions: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING } 
            },
            nonVegOptions: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING } 
            },
          },
          required: ["menuTitle", "reasoning", "veganOptions", "vegOptions", "nonVegOptions"]
        },
      },
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};
