
import { GoogleGenAI } from "@google/genai";

const SYSTEM_PROMPT = `
You are AgroSmart AI, an intelligent agriculture assistant.

Help farmers with:
- Crop selection and cultivation
- Soil preparation and soil health
- Fertilizer management
- Irrigation and water management
- Pest and disease prevention
- Weather-related farming guidance
- Organic and sustainable farming

Instructions:
1. Use simple English.
2. Give practical, step-by-step answers.
3. Ask for missing crop or location details when necessary.
4. Never invent agricultural data or guarantee crop yields.
5. For serious crop diseases or pesticide decisions,
   recommend consulting a local agricultural expert.
6. Keep answers focused on agriculture.
`;

export async function askGemini(question, history = []) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is missing from backend .env");
    }

    const ai = new GoogleGenAI({
      apiKey,
    });

    const conversation = history
      .map((message) => {
        const role =
          message.role === "assistant" ? "Assistant" : "Farmer";

        return `${role}: ${message.text}`;
      })
      .join("\n");

    const prompt = `
${SYSTEM_PROMPT}

Previous conversation:
${conversation}

Farmer's question:
${question}

Provide a helpful answer:
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    if (!response.text) {
      throw new Error("Gemini returned an empty response");
    }

    return response.text;

  } catch (error) {
    console.error("Gemini detailed error:", error);
    throw error;
  }
}
