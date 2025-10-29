
import { GoogleGenAI, Type } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function suggestTasks(prompt: string): Promise<string[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `You are a helpful assistant that helps users break down a goal or complex task into a simple to-do list.
      Based on the user's input, generate a list of 3 to 7 actionable to-do items.
      User input: "${prompt}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tasks: {
              type: Type.ARRAY,
              description: "A list of actionable to-do items.",
              items: {
                type: Type.STRING,
                description: "A single to-do item.",
              },
            },
          },
          required: ["tasks"],
        },
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    
    if (result && Array.isArray(result.tasks)) {
      return result.tasks;
    }

    return [];
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get suggestions from AI. Please check your API key and try again.");
  }
}
