import { GoogleGenAI } from "@google/genai";
import { CrisisEvent } from "../types";

const generateCrisis = async (): Promise<CrisisEvent> => {
  try {
    const apiKey = process.env.API_KEY;
    
    if (!apiKey) {
      // Fallback if no API key is present
      return {
        id: 'FLBK-99',
        title: 'HYDRA REMNANT ACTIVITY',
        location: 'Eastern European Border',
        severity: 'HIGH',
        description: 'Unconfirmed reports of Hydra splinter cell moving advanced weaponry across the border.'
      };
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `
      Generate a single, urgent Marvel Cinematic Universe style crisis event.
      It should sound like an official military/UN distress beacon.
      Return strictly a JSON object with the following keys:
      "title" (short headline),
      "location" (city/country),
      "severity" (one of: HIGH, EXTREME, CATASTROPHIC),
      "description" (2 sentences max).
      Do not wrap in code blocks.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response text");

    const data = JSON.parse(text);

    return {
      id: `UN-INC-${Math.floor(Math.random() * 10000)}`,
      title: data.title || "UNKNOWN ANOMALY",
      location: data.location || "Unknown",
      severity: data.severity || "HIGH",
      description: data.description || "Data corrupted."
    };

  } catch (error) {
    console.error("Gemini Crisis Generation Error", error);
    return {
      id: 'ERR-00',
      title: 'LATVERIAN DRONE INCURSION',
      location: 'Symkaria Airspace',
      severity: 'EXTREME',
      description: 'Automated drone swarm detected breaching sovereign airspace. Civilian casualties probable.'
    };
  }
};

export { generateCrisis };