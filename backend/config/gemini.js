// Import the official Google Gemini SDK.
// This package gives us the tools needed to send requests to Gemini from Node.js.
const { GoogleGenAI } = require("@google/genai");

// Read the API key from environment variables.
// process.env is a built-in Node.js object that stores values from the .env file.
// We will add GEMINI_API_KEY in the .env file, like: GEMINI_API_KEY=your_key_here
const apiKey = process.env.GEMINI_API_KEY;

// Check whether the API key was actually loaded.
// If it is missing, we log a warning so the developer knows to fix it.
if (!apiKey) {
  console.warn("GEMINI_API_KEY is missing. Add it to your .env file before using Gemini.");
}

// Create the Gemini client instance with the API key.
// This is the object we later use to send prompts and receive answers from Gemini.
const geminiClient = new GoogleGenAI({ apiKey });

// Export the client so other files in the project can reuse it.
// A service file can import this client and call Gemini without rewriting setup code.
module.exports = {
  geminiClient,
};
