const express = require("express");
const { generateStudyController } = require("../controllers/geminiController");
const { optionalAuth } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/generate", optionalAuth, generateStudyController);

module.exports = router;
