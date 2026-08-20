const { pool } = require("../config/db");

const createDeck = async ({ user_id, title, description }) => {
  const result = await pool.query(
    `
      INSERT INTO decks (user_id, title, description)
      VALUES ($1, $2, $3)
      RETURNING *
    `,
    [user_id, title, description || ""]
  );

  return result.rows[0];
};

const getDecks = async (user_id) => {
  let query = `
    SELECT 
      d.id,
      d.user_id,
      d.title,
      d.description,
      d.created_at,
      COUNT(DISTINCT f.id)::int AS flashcards_count,
      COUNT(DISTINCT q.id)::int AS quizzes_count,
      s.content AS summary
    FROM decks d
    LEFT JOIN flashcards f ON d.id = f.deck_id
    LEFT JOIN quizzes q ON d.id = q.deck_id
    LEFT JOIN summaries s ON d.id = s.deck_id
  `;
  const values = [];

  if (user_id) {
    query += ` WHERE d.user_id = $1 `;
    values.push(user_id);
  }

  query += ` GROUP BY d.id, s.content ORDER BY d.created_at DESC`;

  const result = await pool.query(query, values);
  return result.rows;
};

const getDeckById = async (id) => {
  const deckResult = await pool.query(
    `
      SELECT d.*, s.content AS summary
      FROM decks d
      LEFT JOIN summaries s ON d.id = s.deck_id
      WHERE d.id = $1
    `,
    [id]
  );

  if (deckResult.rows.length === 0) {
    return null;
  }

  const deck = deckResult.rows[0];

  const flashcardsResult = await pool.query(
    `
      SELECT id, question, answer, created_at
      FROM flashcards
      WHERE deck_id = $1
      ORDER BY id ASC
    `,
    [id]
  );

  const quizzesResult = await pool.query(
    `
      SELECT q.id AS quiz_id, q.title, q.description,
             qq.id AS question_id, qq.question, qq.options, qq.answer, qq.explanation, qq.question_type
      FROM quizzes q
      LEFT JOIN quiz_questions qq ON q.id = qq.quiz_id
      WHERE q.deck_id = $1
      ORDER BY qq.id ASC
    `,
    [id]
  );

  const allQuestions = [];
  const multipleChoice = [];
  const trueFalse = [];

  quizzesResult.rows.forEach((row) => {
    if (!row.question_id) return;

    let parsedOptions = row.options;
    if (typeof row.options === "string") {
      try {
        parsedOptions = JSON.parse(row.options);
      } catch (e) {
        parsedOptions = [];
      }
    }

    const item = {
      id: row.question_id,
      type: row.question_type || "multiple_choice",
      question: row.question,
      options: Array.isArray(parsedOptions) ? parsedOptions : [],
      answer: row.answer,
      explanation: row.explanation || "",
    };

    allQuestions.push(item);

    if (row.question_type === "true_false") {
      trueFalse.push({
        id: row.question_id,
        question: row.question,
        answer: String(row.answer).toLowerCase() === "true" || row.answer === true,
      });
    } else {
      multipleChoice.push(item);
    }
  });

  return {
    ...deck,
    flashcards: flashcardsResult.rows.map((f) => ({
      id: f.id,
      front: f.question,
      back: f.answer,
      question: f.question,
      answer: f.answer,
    })),
    quiz: {
      allQuestions,
      multipleChoice,
      trueFalse,
    },
  };
};

const updateDeck = async (id, { title, description }) => {
  const fields = [];
  const values = [];

  if (title !== undefined) {
    fields.push(`title = $${fields.length + 1}`);
    values.push(title);
  }

  if (description !== undefined) {
    fields.push(`description = $${fields.length + 1}`);
    values.push(description);
  }

  if (fields.length === 0) {
    return getDeckById(id);
  }

  values.push(id);

  const result = await pool.query(
    `
      UPDATE decks
      SET ${fields.join(", ")}
      WHERE id = $${values.length}
      RETURNING *
    `,
    values
  );

  return result.rows[0];
};

const deleteDeck = async (id) => {
  const result = await pool.query(
    `
      DELETE FROM decks
      WHERE id = $1
      RETURNING *
    `,
    [id]
  );

  return result.rows[0];
};

module.exports = {
  createDeck,
  getDecks,
  getDeckById,
  updateDeck,
  deleteDeck,
};
