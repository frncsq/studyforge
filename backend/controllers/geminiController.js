// Import the service function that actually calls Gemini.
// This keeps the controller focused on HTTP request handling only.
const { generateSummary } = require("../services/geminiService");

// Create an async controller function.
// Its job is to handle the incoming request for generating a summary.
async function generateSummaryController(req, res, next) {
  try {
    // Read the notes from the request body.
    // The client will send JSON like { "notes": "some study notes" }.
    const { notes } = req.body;

    // Validate that notes exist.
    // If notes is missing, empty, or not a valid string, return a 400 error.
    if (!notes || typeof notes !== "string" || notes.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Study notes are required.",
      });
    }

    // If notes are valid, call the service function.
    // This passes the actual work to the service layer.
    const summary = await generateSummary(notes);

    // Return a successful JSON response.
    // This is the response the frontend will receive.
    return res.status(200).json({
      success: true,
      summary,
    });
  } catch (error) {
    // If something fails in the service or anywhere else, send a proper error response.
    const statusCode = error.statusCode || 500;

    return res.status(statusCode).json({
      success: false,
      message: error.message || "Failed to generate summary.",
    });
  }
}

// Export the controller function so the route can use it.
module.exports = {
  generateSummaryController,
};
