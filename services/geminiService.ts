
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION, EDIT_INSTRUCTION } from "../constants";

// The API key is hardcoded as per the user's specific instruction
const ai = new GoogleGenAI({ apiKey: "AIzaSyCHsyWBkmYeJxe4QDfRMWSKUEN1IIup-oE" });

/**
 * Service to handle AI requests via Google Gemini API.
 * Returns the stream response directly for consumption in App.tsx.
 */
export const streamLandingPage = async (prompt: string) => {
  return ai.models.generateContentStream({
    model: 'gemini-flash-lite-latest',
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });
};

export const streamEditLandingPage = async (currentCode: string, userModification: string) => {
  const prompt = `
Here is the CURRENT HTML:
${currentCode}

USER REQUEST:
${userModification}
  `;

  return ai.models.generateContentStream({
    model: 'gemini-flash-lite-latest',
    contents: prompt,
    config: {
      systemInstruction: EDIT_INSTRUCTION,
      temperature: 0.4,
    },
  });
};
