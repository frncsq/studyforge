const { summarizeNotes } = require("../services/geminiService");

const generateSummary = async (req, res, next) => {
  try {
    const { notes } = req.body;

    const summary = await summarizeNotes(notes);

    res.status(200).json({
      success: true,
      summary,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  generateSummary,
};
