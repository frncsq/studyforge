const { pool } = require("../config/db");

const ensureUserExists = async (userId) => {
  if (userId) {
    const result = await pool.query(
      `SELECT id FROM users WHERE id = $1`,
      [userId]
    );

    if (result.rows[0]) {
      return Number(userId);
    }
  }

  const uniqueEmail = `guest_${Date.now()}_${Math.random().toString(36).slice(2, 8)}@studyforge.local`;
  const result = await pool.query(
    `
      INSERT INTO users (email, name, password_hash)
      VALUES ($1, $2, $3)
      RETURNING id
    `,
    [uniqueEmail, "Guest User", "guest-user-placeholder"]
  );

  return result.rows[0].id;
};

const saveGeneratedStudyPack = async ({
  userId,
  deckTitle,
  summary,
  flashcards = [],
  multipleChoiceQuestions = [],
  trueFalseQuestions = [],
  allQuestions = [],
}) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const actualUserId = await ensureUserExists(userId);
    const deckTitleValue = deckTitle && deckTitle.trim() ? deckTitle.trim() : "Generated Deck";

    const deckResult = await client.query(
      `
        INSERT INTO decks (user_id, title, description)
        VALUES ($1, $2, $3)
        RETURNING id
      `,
      [actualUserId, deckTitleValue, summary || ""]
    );

    const deckId = deckResult.rows[0].id;

    if (summary) {
      await client.query(
        `
          INSERT INTO summaries (deck_id, content)
          VALUES ($1, $2)
        `,
        [deckId, summary]
      );
    }

    for (const flashcard of flashcards) {
      const front = String(flashcard?.question || flashcard?.front || "").trim();
      const back = String(flashcard?.answer || flashcard?.back || "").trim();

      if (front && back) {
        await client.query(
          `
            INSERT INTO flashcards (deck_id, question, answer)
            VALUES ($1, $2, $3)
          `,
          [deckId, front, back]
        );
      }
    }

    const quizResult = await client.query(
      `
        INSERT INTO quizzes (deck_id, title, description)
        VALUES ($1, $2, $3)
        RETURNING id
      `,
      [deckId, `${deckTitleValue} Quiz`, "Generated from study notes"]
    );

    const quizId = quizResult.rows[0].id;

    const questionsToSave = allQuestions.length > 0
      ? allQuestions
      : [
          ...multipleChoiceQuestions.map((q) => ({ ...q, type: q.type || "multiple_choice" })),
          ...trueFalseQuestions.map((q) => ({ ...q, type: "true_false" })),
        ];

    for (const question of questionsToSave) {
      const prompt = String(question?.question || "").trim();
      const type = String(question?.type || "multiple_choice").toLowerCase();
      const answer = String(question?.answer || "").trim();
      const explanation = String(question?.explanation || "").trim();

      let optionsPayload = [];
      if (type === "matching" && Array.isArray(question?.pairs)) {
        optionsPayload = question.pairs;
      } else if (type === "ordering" && Array.isArray(question?.items)) {
        optionsPayload = question.items;
      } else if (type === "true_false") {
        optionsPayload = ["True", "False"];
      } else if (Array.isArray(question?.options)) {
        optionsPayload = question.options;
      }

      if (prompt) {
        await client.query(
          `
            INSERT INTO quiz_questions (quiz_id, question, options, answer, explanation, question_type)
            VALUES ($1, $2, $3, $4, $5, $6)
          `,
          [quizId, prompt, JSON.stringify(optionsPayload), answer, explanation, type]
        );
      }
    }

    await client.query("COMMIT");

    return {
      deckId,
      quizId,
      userId: actualUserId,
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

module.exports = {
  saveGeneratedStudyPack,
};
