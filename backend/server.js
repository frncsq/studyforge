const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { port } = require("./config/env");
const { testConnection } = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const deckRoutes = require("./routes/deckRoutes");
const geminiRoutes = require("./routes/geminiRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "StudyForge API Running",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/decks", deckRoutes);
app.use("/api", geminiRoutes);

app.use((req, res, next) => {
  const error = new Error("Route not found");
  error.status = 404;
  next(error);
});

app.use((err, req, res, next) => {
  const statusCode = err.status || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

app.listen(port, async () => {
  console.log(`🚀 Server running on port ${port}`);

  const dbConnected = await testConnection();

  if (!dbConnected) {
    console.error("Database connection failed.");
  }
});
