// Import the Gemini client from the config file.
// This keeps the Gemini setup in one place and makes this service easier to reuse.
const { geminiClient } = require("../config/gemini");

// Create an async function called generateSummary.
// It accepts one parameter called notes, which is the user's study notes.
async function generateSummary(notes) {
  // Check whether notes were provided.
  // If they are missing, empty, or not a string, stop early with a clear error.
  if (!notes || typeof notes !== "string" || notes.trim() === "") {
    const error = new Error("Study notes are required.");
    error.statusCode = 400;
    throw error;
  }

  try {
    // Send the notes to Gemini.
    // We ask Gemini to generate only a short summary.
    const response = await geminiClient.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `Summarize the following study notes in a short, clear way. Keep only the main idea and the most important points. Do not include flashcards, quizzes, or extra questions.\n\n${notes}`,
    });

    // Read the returned text from Gemini.
    // response.text is the actual summary that Gemini generated.
    const summary = response?.text || "";

    // Make sure Gemini returned something useful.
    // If the summary is empty, throw an error.
    if (!summary || summary.trim() === "") {
      const error = new Error("Gemini returned an empty summary.");
      error.statusCode = 502;
      throw error;
    }

    // Return only the summary text.
    return summary.trim();
  } catch (error) {
    // If the error already has a status code, keep it.
    if (error?.statusCode) {
      throw error;
    }

    // Otherwise, wrap it in a cleaner, more readable error.
    const wrappedError = new Error(`Gemini request failed: ${error.message}`);
    wrappedError.statusCode = 500;
    throw wrappedError;
  }
}

// Export the function so other files can use it.
module.exports = {
  generateSummary,
};
