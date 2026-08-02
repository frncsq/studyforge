const { pool } = require("../config/db");

const getUserById = async (id) => {
  const result = await pool.query(
    `
      SELECT id, name, email, created_at
      FROM users
      WHERE id = $1
    `,
    [id]
  );
  return result.rows[0];
};

const getUserStats = async (userId) => {
  const deckCountResult = await pool.query(
    `SELECT COUNT(*)::int AS total_decks FROM decks WHERE user_id = $1`,
    [userId]
  );

  const cardCountResult = await pool.query(
    `
      SELECT COUNT(f.id)::int AS total_cards
      FROM flashcards f
      JOIN decks d ON f.deck_id = d.id
      WHERE d.user_id = $1
    `,
    [userId]
  );

  const quizCountResult = await pool.query(
    `
      SELECT COUNT(q.id)::int AS total_quizzes
      FROM quizzes q
      JOIN decks d ON q.deck_id = d.id
      WHERE d.user_id = $1
    `,
    [userId]
  );

  return {
    totalDecks: deckCountResult.rows[0]?.total_decks || 0,
    totalCards: cardCountResult.rows[0]?.total_cards || 0,
    totalQuizzes: quizCountResult.rows[0]?.total_quizzes || 0,
  };
};

module.exports = {
  getUserById,
  getUserStats,
};
