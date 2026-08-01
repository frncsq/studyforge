const express = require("express");
const { generateSummary } = require("../controllers/generateController");

const router = express.Router();

router.post("/generate", generateSummary);

module.exports = router;
