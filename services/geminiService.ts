
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const optimizeDescription = async (title: string, currentDesc: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Improve this marketplace listing description. Make it professional, enticing, and highlight key features. 
      Product: ${title}
      Current Description: ${currentDesc}`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    return response.text?.trim() || currentDesc;
  } catch (error) {
    console.error("Gemini Error:", error);
    return currentDesc;
  }
};

export const suggestPrice = async (title: string, condition: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Based on common market prices for outdoor gear, suggest a fair used price range for: ${title} in ${condition} condition. Return as a short string.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    return response.text?.trim();
  } catch (error) {
    return null;
  }
};
