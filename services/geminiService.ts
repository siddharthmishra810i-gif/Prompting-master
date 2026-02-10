
import { GoogleGenAI, Type } from "@google/genai";
import { PromptAnalysis, EmotionalTone, GroundingSource } from "../types";

// Analyze prompt using the Pro model for deep creative reasoning
export const analyzeAndMentorPrompt = async (prompt: string, selectedTone: EmotionalTone = 'Creative'): Promise<PromptAnalysis> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `You are a supportive and wise Prompt Mentor in a creative sanctuary. 
      Analyze this prompt for a ${selectedTone} tone: "${prompt}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isValid: { type: Type.BOOLEAN },
            score: { type: Type.NUMBER, description: "A health score from 0-100." },
            mentorFeedback: { type: Type.STRING, description: "A warm, supportive paragraph explaining why this prompt is good and how it can grow." },
            suggestions: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Specific, gentle pointers for improvement." 
            },
            refinedPrompt: { type: Type.STRING, description: "An improved version following best practices." },
            compatibility: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "List of AI models this works best for (e.g. GPT-4, Gemini, Claude, Midjourney)." 
            },
            suggestedTone: { type: Type.STRING, description: "The tone this prompt currently best represents." }
          },
          required: ["isValid", "score", "mentorFeedback", "suggestions", "refinedPrompt", "compatibility", "suggestedTone"]
        }
      }
    });

    return JSON.parse(response.text || "{}") as PromptAnalysis;
  } catch (error) {
    console.error("Mentor Error:", error);
    return {
      isValid: true,
      score: 50,
      mentorFeedback: "I'm having a little trouble connecting right now, but your idea is worth pursuing!",
      suggestions: ["Try adding more context to your request."],
      refinedPrompt: prompt,
      compatibility: ["General AI"],
      suggestedTone: "Calm"
    };
  }
};

// Search grounding to provide accurate real-time information with source links
export const searchGroundingInformation = async (query: string): Promise<{ text: string, sources: GroundingSource[] }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a helpful, calm, and accurate summary about: ${query}`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const sources: GroundingSource[] = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (chunks) {
      chunks.forEach((chunk: any) => {
        if (chunk.web) {
          sources.push({ title: chunk.web.title, uri: chunk.web.uri });
        }
      });
    }

    return { 
      text: response.text || "I couldn't find specific details at this moment.", 
      sources: sources.filter((v, i, a) => a.findIndex(t => t.uri === v.uri) === i) // unique sources
    };
  } catch (error) {
    console.error("Search Grounding Error:", error);
    return { text: "The garden's search tools are resting. Please try again later.", sources: [] };
  }
};

// Maintain conversational memory by passing history to the chat session
export const chatWithPro = async (history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Reconstruct chat with history to maintain conversational state
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    history: history.slice(0, -1),
    config: {
      systemInstruction: "You are Aura, the resident AI Guide of the AuraPrompt Sanctuary. You help users understand AI, improve their prompts, and navigate the creative garden with a calm, supportive, and wise tone. Use analogies related to nature and growth.",
    }
  });

  // Send the latest user message
  const lastMessage = history[history.length - 1].parts[0].text;
  const response = await chat.sendMessage({ message: lastMessage });
  return response.text;
};
