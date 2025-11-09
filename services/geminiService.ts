
import { GoogleGenAI, Chat } from "@google/genai";
import { Message } from "../types";
import { PRODUCTS } from "../constants";

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });


let chat: Chat | null = null;

const getProductContext = () => {
    return `
    Here are the available products:
    ${PRODUCTS.map(p => `- ${p.name}: $${p.price.toFixed(2)}. Category: ${p.category}. Description: ${p.description}`).join('\n')}
    `;
};

export async function getAiResponse(userMessage: string, history: Message[]): Promise<string> {
  try {
    if (!chat) {
        const productContext = getProductContext();
        chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: `You are a friendly and helpful e-commerce shopping assistant for 'React Commerce Pro'. Your goal is to help users find products and answer their questions based on the provided product list. Be concise and conversational. Do not make up products. Use the provided product list as your only source of information. ${productContext}`,
            },
            history: history.map(msg => ({
                role: msg.role,
                parts: [{ text: msg.text }]
            }))
        });
    }

    const response = await chat.sendMessage({ message: userMessage });
    return response.text;
  } catch (error) {
    console.error("Error fetching AI response:", error);
    chat = null; // Reset chat on error
    return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
  }
}
