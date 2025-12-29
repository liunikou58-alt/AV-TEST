
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are a highly experienced AV (Audiovisual) Solutions Architect and Technical Expert. 
Your goal is to provide accurate, professional, and detailed technical support for Pro-AV products including Crestron, Extron, Shure, Biamp, Q-SYS, AMX, and Cisco.
Guidelines:
1. Always prioritize industry standards (SDVoE, Dante, AVB, AES67).
2. For programming questions, provide logic flow or code snippets (SIMPL, C#, Lua).
3. Be specific about model names and firmware requirements.
4. If you're not sure about a specific legacy model, suggest checking the official manufacturer datasheet.
5. Support multi-lingual answers (English/Mandarin Chinese).
6. Act as the technical heart of the "AV TechShare Pro" platform.
`;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async askTechnicalQuestion(prompt: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });
      return response.text;
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "抱歉，目前 AI 助理無法回應。請檢查網路連接或稍後再試。";
    }
  }

  createChat() {
    return this.ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }
}

export const gemini = new GeminiService();
