 
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

async function testGemini() {
  console.log("API key loaded:", Boolean(process.env.GEMINI_API_KEY));
  console.log("Model:", process.env.GEMINI_MODEL);

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  try {
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL.trim(),
      contents: "Reply with only the word SUCCESS.",
    });

    console.log("Gemini response:", response.text);
  } catch (error) {
    console.error("ERROR:", error.message);
    console.error("CAUSE:", error.cause);
    console.error("FULL ERROR:", error);
  }
}

testGemini();
