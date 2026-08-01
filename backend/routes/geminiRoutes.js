// Import Express Router.
// Router is a helper that lets us group related routes together.
const express = require("express");

// Import the controller that handles the summary request.
// This file will use the controller logic for the Gemini summary endpoint.
const { generateSummaryController } = require("../controllers/geminiController");

// Create a router object.
// This router will hold all the routes related to Gemini features.
const router = express.Router();

// Create a POST route at /generate.
// When a client sends a POST request here, the controller runs.
router.post("/generate", generateSummaryController);

// Export the router so it can be mounted in the main server file later.
module.exports = router;
