const express = require("express");
const {
  createDeckController,
  getDecksController,
  getDeckByIdController,
  updateDeckController,
  deleteDeckController,
} = require("../controllers/deckController");
const { optionalAuth, authMiddleware } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", optionalAuth, createDeckController);
router.get("/", optionalAuth, getDecksController);
router.get("/:id", optionalAuth, getDeckByIdController);
router.put("/:id", authMiddleware, updateDeckController);
router.delete("/:id", authMiddleware, deleteDeckController);

module.exports = router;
