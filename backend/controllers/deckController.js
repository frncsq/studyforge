const {
  createDeck,
  getDecks,
  getDeckById,
  updateDeck,
  deleteDeck,
} = require("../models/deckModel");

const createDeckController = async (req, res, next) => {
  try {
    const userId = req.user ? req.user.id : Number(req.body.user_id);
    const title = String(req.body.title || "").trim();
    const description = String(req.body.description || "").trim();

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required to create a deck.",
      });
    }

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Deck title is required.",
      });
    }

    const deck = await createDeck({ user_id: userId, title, description });

    return res.status(201).json({
      success: true,
      message: "Deck created successfully.",
      deck,
    });
  } catch (error) {
    return next(error);
  }
};

const getDecksController = async (req, res, next) => {
  try {
    const userId = req.user ? req.user.id : req.query.user_id;
    const decks = await getDecks(userId ? Number(userId) : undefined);

    return res.status(200).json({
      success: true,
      count: decks.length,
      decks,
    });
  } catch (error) {
    return next(error);
  }
};

const getDeckByIdController = async (req, res, next) => {
  try {
    const deckId = Number(req.params.id);

    if (!deckId) {
      return res.status(400).json({
        success: false,
        message: "Valid deck ID is required.",
      });
    }

    const deck = await getDeckById(deckId);

    if (!deck) {
      return res.status(404).json({
        success: false,
        message: "Deck not found.",
      });
    }

    return res.status(200).json({
      success: true,
      deck,
    });
  } catch (error) {
    return next(error);
  }
};

const updateDeckController = async (req, res, next) => {
  try {
    const deckId = Number(req.params.id);
    const title = req.body.title !== undefined ? String(req.body.title).trim() : undefined;
    const description = req.body.description !== undefined ? String(req.body.description).trim() : undefined;

    if (!deckId) {
      return res.status(400).json({
        success: false,
        message: "Valid deck ID is required.",
      });
    }

    if (title !== undefined && !title) {
      return res.status(400).json({
        success: false,
        message: "Deck title cannot be empty.",
      });
    }

    const updatedDeck = await updateDeck(deckId, { title, description });

    if (!updatedDeck) {
      return res.status(404).json({
        success: false,
        message: "Deck not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Deck updated successfully.",
      deck: updatedDeck,
    });
  } catch (error) {
    return next(error);
  }
};

const deleteDeckController = async (req, res, next) => {
  try {
    const deckId = Number(req.params.id);

    if (!deckId) {
      return res.status(400).json({
        success: false,
        message: "Valid deck ID is required.",
      });
    }

    const deleted = await deleteDeck(deckId);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Deck not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Deck deleted successfully.",
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createDeckController,
  getDecksController,
  getDeckByIdController,
  updateDeckController,
  deleteDeckController,
};
