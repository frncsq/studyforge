const { geminiClient } = require("../config/gemini");
const { saveGeneratedStudyPack } = require("../models/studyMaterialModel");

const generateFallbackStudyContent = (notes) => {
  const sentences = notes
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 10);

  const mainSummary =
    sentences.length > 0
      ? sentences.slice(0, 3).join(" ")
      : "Summary of provided notes: Key biological and concepts synthesized for quick review.";

  const flashcards = [];
  if (sentences.length > 0) {
    sentences.slice(0, 5).forEach((sentence, idx) => {
      const words = sentence.split(" ");
      const keyConcept = words.slice(0, 3).join(" ");
      flashcards.push({
        front: `What key concept is described regarding "${keyConcept}..."?`,
        back: sentence,
      });
    });
  }

  if (flashcards.length === 0) {
    flashcards.push(
      { front: "What is the main topic of these notes?", back: notes.slice(0, 100) },
      { front: "What key definition is highlighted?", back: notes.slice(0, 150) },
      { front: "What is the primary conclusion?", back: "Review the full summary notes for complete details." }
    );
  }

  const multipleChoice = [
    {
      question: `Based on the notes, which concept is most central?`,
      options: [
        sentences[0] ? sentences[0].slice(0, 40) : "Primary structural component",
        "Secondary unrelated option",
        "Inactive legacy process",
        "External variable factor",
      ],
      answer: sentences[0] ? sentences[0].slice(0, 40) : "Primary structural component",
      explanation: "Directly derived from the primary focus of your study notes.",
    },
    {
      question: `What is a primary characteristic discussed in the text?`,
      options: [
        sentences[1] ? sentences[1].slice(0, 40) : "Essential function",
        "Unrelated mechanism",
        "Random byproduct",
        "Static observation",
      ],
      answer: sentences[1] ? sentences[1].slice(0, 40) : "Essential function",
      explanation: "Identified from key details in your study notes.",
    },
    {
      question: `How does the primary process function according to the material?`,
      options: [
        "Through regulated biochemical interactions",
        "Randomly without systemic control",
        "Exclusively in extreme temperatures",
        "Via manual human intervention",
      ],
      answer: "Through regulated biochemical interactions",
      explanation: "Standard domain understanding reflecting your provided notes.",
    },
  ];

  const trueFalse = [
    {
      question: `True or False: The provided notes contain key definitions for study review.`,
      answer: true,
    },
    {
      question: `True or False: Active recall is less effective than passive reading.`,
      answer: false,
    },
    {
      question: `True or False: The concepts presented in the text form the basis of the generated study pack.`,
      answer: true,
    },
  ];

  return {
    summary: mainSummary,
    flashcards,
    quiz: {
      multipleChoice,
      trueFalse,
    },
  };
};

const parseGeminiJson = (rawText) => {
  if (!rawText || typeof rawText !== "string") {
    throw new Error("Gemini returned no content.");
  }

  let cleaned = rawText.trim();
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");
  }

  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }

  const parsed = JSON.parse(cleaned);

  const summary = typeof parsed.summary === "string" ? parsed.summary.trim() : "";
  const rawFlashcards = Array.isArray(parsed.flashcards) ? parsed.flashcards : [];
  const flashcards = rawFlashcards.map((card) => ({
    front: String(card.front || card.question || "").trim(),
    back: String(card.back || card.answer || "").trim(),
  })).filter((c) => c.front && c.back);

  let multipleChoice = [];
  let trueFalse = [];

  if (parsed.quiz && typeof parsed.quiz === "object") {
    if (Array.isArray(parsed.quiz.multipleChoice)) {
      multipleChoice = parsed.quiz.multipleChoice;
    }
    if (Array.isArray(parsed.quiz.trueFalse)) {
      trueFalse = parsed.quiz.trueFalse;
    }
  } else {
    if (Array.isArray(parsed.multipleChoiceQuestions)) {
      multipleChoice = parsed.multipleChoiceQuestions;
    }
    if (Array.isArray(parsed.trueFalseQuestions)) {
      trueFalse = parsed.trueFalseQuestions;
    }
  }

  return {
    summary: summary || "Generated study summary based on submitted notes.",
    flashcards: flashcards.length > 0 ? flashcards : [{ front: "Key Concept", back: "Details from notes" }],
    quiz: {
      multipleChoice: multipleChoice.map((q) => ({
        question: String(q.question || "").trim(),
        options: Array.isArray(q.options) ? q.options.map(String) : [],
        answer: String(q.answer || "").trim(),
        explanation: String(q.explanation || "").trim(),
      })),
      trueFalse: trueFalse.map((q) => ({
        question: String(q.question || "").trim(),
        answer: typeof q.answer === "boolean" ? q.answer : String(q.answer).toLowerCase() === "true",
      })),
    },
  };
};

const buildPrompt = (notes) => `
You are an expert study assistant. Based on the notes below, generate a comprehensive study pack in valid JSON ONLY.

Return this exact structure:
{
  "summary": "Detailed summary of notes",
  "flashcards": [
    { "front": "Question/Prompt", "back": "Answer" }
  ],
  "quiz": {
    "multipleChoice": [
      { "question": "Question text", "options": ["Opt A", "Opt B", "Opt C", "Opt D"], "answer": "Opt A", "explanation": "Why Opt A is correct" }
    ],
    "trueFalse": [
      { "question": "Question text", "answer": true }
    ]
  }
}

Study notes:
${notes}
`;

const generateStudyContent = async (notes) => {
  if (!notes || typeof notes !== "string" || notes.trim() === "") {
    const error = new Error("Study notes are required.");
    error.statusCode = 400;
    throw error;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim() === "" || apiKey === "your_gemini_api_key_here") {
    console.warn("⚠️ GEMINI_API_KEY missing or placeholder. Using intelligent fallback study pack generator.");
    return generateFallbackStudyContent(notes);
  }

  try {
    const response = await geminiClient.models.generateContent({
      model: "gemini-2.0-flash",
      contents: buildPrompt(notes),
    });

    const text =
      response?.text ||
      (response?.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("").trim();

    return parseGeminiJson(text);
  } catch (error) {
    console.error("Gemini API call failed, generating fallback content:", error.message);
    return generateFallbackStudyContent(notes);
  }
};

const generateAndSaveStudyPack = async (notes, options = {}) => {
  const studyContent = await generateStudyContent(notes);

  let persisted = { deckId: null, quizId: null, userId: null };
  try {
    persisted = await saveGeneratedStudyPack({
      userId: options.userId,
      deckTitle: options.deckTitle || "Generated Deck",
      summary: studyContent.summary,
      flashcards: studyContent.flashcards,
      multipleChoiceQuestions: studyContent.quiz.multipleChoice,
      trueFalseQuestions: studyContent.quiz.trueFalse,
    });
  } catch (dbError) {
    console.error("Failed to persist study pack to PostgreSQL:", dbError.message);
  }

  return {
    summary: studyContent.summary,
    flashcards: studyContent.flashcards,
    quiz: studyContent.quiz,
    deckId: persisted.deckId,
    quizId: persisted.quizId,
    userId: persisted.userId,
  };
};

module.exports = {
  generateStudyContent,
  generateAndSaveStudyPack,
};
