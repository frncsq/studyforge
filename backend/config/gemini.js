const { GoogleGenAI } = require("@google/genai");

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn("GEMINI_API_KEY is missing. Add it to your .env file before using Gemini.");
}

const geminiClient = new GoogleGenAI({ apiKey: apiKey || "" });

module.exports = {
  geminiClient,
};
