const dotenv = require("dotenv");

dotenv.config();

module.exports = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  jwtSecret: process.env.JWT_SECRET || "studyforge-development-secret",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
};
