const getHealthStatus = (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: "StudyForge API is running.",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getHealthStatus,
};
