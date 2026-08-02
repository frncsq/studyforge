const { generateAndSaveStudyPack } = require("../services/geminiService");

const generateStudyController = async (req, res, next) => {
  try {
    const { notes, deck_title } = req.body;
    const userId = req.user ? req.user.id : req.body.user_id;

    if (!notes || typeof notes !== "string" || notes.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Study notes are required.",
      });
    }

    const studyContent = await generateAndSaveStudyPack(notes, {
      userId,
      deckTitle: deck_title,
    });

    return res.status(200).json(studyContent);
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({
      success: false,
      message: error.message || "Failed to generate study content.",
    });
  }
};

module.exports = {
  generateStudyController,
};
