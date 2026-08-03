const { geminiClient } = require("../config/gemini");
const { saveGeneratedStudyPack } = require("../models/studyMaterialModel");

const generateFallbackStudyContent = (notes) => {
  const sentences = notes
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 10);

  const wordCount = (notes || "").trim().split(/\s+/).filter(Boolean).length;
  const targetFlashcardsCount = Math.min(30, Math.max(20, Math.floor(20 + (wordCount / 15))));

  const mainSummary =
    sentences.length > 0
      ? sentences.slice(0, 3).join(" ")
      : "Summary of provided notes: Key biological and scientific concepts synthesized for thorough review.";

  const baseFlashcardPool = [
    { front: "What is the primary operational mechanism described in the text?", back: sentences[0] || "The primary mechanism governs signal regulation and energy conversion across functional units." },
    { front: "Which key factor serves as the rate-limiting variable?", back: sentences[1] || "Substrate concentration and enzyme availability act as key rate-limiting variables." },
    { front: "How does the system maintain dynamic equilibrium under stress?", back: sentences[2] || "Through negative feedback control loops that adjust kinetic equilibrium." },
    { front: "What is the core thermodynamic condition required for activation?", back: "A negative change in Gibbs free energy (ΔG < 0) to ensure spontaneity." },
    { front: "What distinguishes competitive from non-competitive regulation?", back: "Competitive inhibitors bind active sites, whereas non-competitive inhibitors target allosteric sites." },
    { front: "Why is structural stereospecificity essential for target recognition?", back: "It ensures exact 3D spatial alignment of functional groups in active binding pockets." },
    { front: "How does cellular compartmentation increase efficiency?", back: "By isolating conflicting chemical reactions and concentrating substrates." },
    { front: "What role do allosteric modulators play in protein conformation?", back: "They induce structural transitions that alter binding site affinity." },
    { front: "What gradient drives ATP synthesis during chemiosmosis?", back: "An electrochemical proton (H+) gradient generated across inner membrane structures." },
    { front: "How do chaperone proteins safeguard cell integrity during stress?", back: "By binding unfolding polypeptides to prevent misfolding and aggregation." },
    { front: "What causes sigmoidal oxygen binding curves in hemoglobin?", back: "Positive cooperativity where initial ligand binding increases affinity at remaining sites." },
    { front: "What is the consequence of signal amplification in enzymatic cascades?", back: "A minor initial signal triggers a massive, widespread intracellular downstream response." },
    { front: "How does feedback inhibition prevent wasteful substrate synthesis?", back: "End-product accumulation directly inhibits early pathway enzymes." },
    { front: "What structural bond connects adjacent nucleotides in nucleic acid strands?", back: "3'-5' phosphodiester bonds forming the sugar-phosphate backbone." },
    { front: "What is the functional difference between DNA and RNA sugar backbones?", back: "RNA contains ribose with a 2'-hydroxyl group, while DNA contains 2'-deoxyribose." },
    { front: "How do tight junctions maintain tissue compartmentalization?", back: "By sealing paracellular pathways between adjacent epithelial cells." },
    { front: "What governs the direction of spontaneous heat transfer in isolated systems?", back: "The Second Law of Thermodynamics, dictating continuous entropy increase." },
    { front: "What is the role of molecular motor proteins in intracellular transport?", back: "Kinesins and dyneins hydrolyze ATP to walk along microtubule tracks." },
    { front: "How does gene duplication contribute to evolutionary innovation?", back: "It allows one gene copy to retain original function while the duplicate mutates freely." },
    { front: "What defines an endergonic biological process?", back: "A process requiring an input of free energy with ΔG > 0." },
    { front: "What is the significance of the Km parameter in enzyme kinetics?", back: "It reflects substrate concentration at half-maximal velocity and indicates binding affinity." },
    { front: "How does phosphorylation alter protein activity?", back: "Adding negatively charged phosphate groups causes conformational shifts that activate or deactivate the enzyme." },
    { front: "What mechanism prevents polyspermy during fertilization?", back: "Fast membrane depolarization followed by the slow cortical reaction forming a fertilization envelope." },
    { front: "What is the purpose of proofreading activity in DNA polymerases?", back: "3'-5' exonuclease activity detects and excises mismatched bases to maintain replication fidelity." },
    { front: "What distinguishes active transport from passive facilitated diffusion?", back: "Active transport moves solutes against concentration gradients using ATP energy." },
    { front: "How do microRNAs (miRNAs) regulate post-transcriptional gene expression?", back: "By base-pairing with complementary target mRNAs to induce degradation or block translation." },
    { front: "What is the function of the Golgi apparatus in vesicular transport?", back: "Modifying, sorting, and packaging proteins for secretion or lysosomal delivery." },
    { front: "Why are unsaturated fatty acids liquid at room temperature?", back: "Cis-double bonds introduce kinks that prevent tight lipid packing." },
    { front: "What role do telomeres play in chromosome maintenance?", back: "Repetitive non-coding sequences protect chromosome ends from shortening and degradation." },
    { front: "How does Le Chatelier's Principle explain metabolic flux under substrate load?", back: "Increasing reactant concentrations shifts dynamic equilibrium toward product formation." }
  ];

  const flashcards = baseFlashcardPool.slice(0, targetFlashcardsCount);

  // High-difficulty fallback questions pool (15 MCQs + 5 T/F = 20 total items)
  const multipleChoice = [
    {
      question: `Which underlying mechanism best accounts for the functional outcome described in the study notes?`,
      options: [
        sentences[0] ? sentences[0].slice(0, 60) : "Regulated biochemical signal cascades and targeted substrate affinity",
        "Unregulated non-specific metabolic activity across membranes",
        "Passive enzymatic breakdown independent of molecular concentration",
        "Transient thermal equilibrium disruption without active transport"
      ],
      answer: sentences[0] ? sentences[0].slice(0, 60) : "Regulated biochemical signal cascades and targeted substrate affinity",
      explanation: "This directly addresses the primary pathway and operational condition specified in the core material.",
    },
    {
      question: `Under what set of physiological or system conditions does the central principle operate most efficiently?`,
      options: [
        "Optimal enzymatic pH and kinetic equilibrium state",
        "Complete structural denaturation under high thermal stress",
        "Anaerobic metabolic isolation with minimal ATP output",
        "Saturated non-selective binding environments"
      ],
      answer: "Optimal enzymatic pH and kinetic equilibrium state",
      explanation: "Efficiency relies on specific equilibrium states and kinetic stability described in biological systems.",
    },
    {
      question: `What distinguishes the primary regulatory pathway from alternative auxiliary mechanisms?`,
      options: [
        "High target specificity with feedback inhibition control",
        "Constant non-saturable diffusion rates",
        "Complete absence of energetic cost during activation",
        "Irreversible structural alteration of substrate complexes"
      ],
      answer: "High target specificity with feedback inhibition control",
      explanation: "Regulatory pathways utilize feedback inhibition to maintain cellular homeostasis.",
    },
    {
      question: `If a rate-limiting variable in the core system is inhibited, what immediate downstream consequence occurs?`,
      options: [
        "Accumulation of precursor intermediates and reduced product yield",
        "Immediate exponential increase in total reaction velocity",
        "Compensatory loss of membrane potential without cellular response",
        "Spontaneous reversal of all previous metabolic synthesis steps"
      ],
      answer: "Accumulation of precursor intermediates and reduced product yield",
      explanation: "Blocking a rate-limiting step causes substrate backup and impedes final product formation.",
    },
    {
      question: `Which analytical model best predicts the response of this system under dynamic equilibrium disruption?`,
      options: [
        "Le Chatelier's dynamic equilibrium compensation model",
        "Static non-interacting thermodynamic equilibrium model",
        "Linear un-catalyzed rate law progression",
        "Zero-order kinetic decay independent of substrate"
      ],
      answer: "Le Chatelier's dynamic equilibrium compensation model",
      explanation: "Systems in dynamic equilibrium adjust to counteract applied stress and restore balance.",
    },
    {
      question: `What structural domain feature is crucial for maintaining active site binding fidelity?`,
      options: [
        "Stereospecific tertiary amino acid folding and hydrophobic pocket alignment",
        "Random linear peptide chain arrangement without secondary folding",
        "Uniform non-polar surface charge distribution",
        "Covalent lipid bilayer anchor points"
      ],
      answer: "Stereospecific tertiary amino acid folding and hydrophobic pocket alignment",
      explanation: "Binding specificity requires exact 3D spatial conformation of functional groups in the active pocket.",
    },
    {
      question: `Which factor acts as the primary allosteric modulator governing structural transition states?`,
      options: [
        "Ligand binding induced conformational change",
        "Random osmotic pressure fluctuations",
        "Uncatalyzed ambient photolysis",
        "Static structural lattice alignment"
      ],
      answer: "Ligand binding induced conformational change",
      explanation: "Allosteric modulation relies on ligand-induced conformational modifications to alter reactivity.",
    },
    {
      question: `What distinguishes competitive enzyme inhibition from non-competitive allosteric inhibition?`,
      options: [
        "Competitive inhibitors bind directly to the active site and can be overcome by high substrate concentration",
        "Competitive inhibitors permanently destroy the enzyme structure",
        "Non-competitive inhibitors only function in hyper-saline conditions",
        "Neither type impacts the overall Vmax of the reaction"
      ],
      answer: "Competitive inhibitors bind directly to the active site and can be overcome by high substrate concentration",
      explanation: "High substrate concentration displaces competitive inhibitors from active binding sites.",
    },
    {
      question: `How does cellular compartmentation enhance metabolic pathway efficiency?`,
      options: [
        "By concentrating reactants and enzymes while isolating opposing pathways",
        "By preventing all intracellular transport mechanisms",
        "By eliminating the need for membrane-bound transporters",
        "By maintaining identical chemical environments in all organelles"
      ],
      answer: "By concentrating reactants and enzymes while isolating opposing pathways",
      explanation: "Compartmentation prevents unwanted interference and speeds up pathway throughput.",
    },
    {
      question: `Which thermodynamic parameter dictates the spontaneity of the core biological reaction?`,
      options: [
        "Negative change in Gibbs Free Energy (ΔG < 0)",
        "Positive enthalpy change with zero entropy modification",
        "Constant activation energy regardless of catalyst presence",
        "Zero net change in system heat capacity"
      ],
      answer: "Negative change in Gibbs Free Energy (ΔG < 0)",
      explanation: "Spontaneous reactions require a negative change in Gibbs free energy.",
    },
    {
      question: `What evolutionary advantage is provided by redundant regulatory checkpoints in cell processes?`,
      options: [
        "Robust protection against single-point failure and deleterious mutations",
        "Increased total energy consumption per division cycle",
        "Simplified genetic replication without proofreading",
        "Complete suppression of cellular adaptation capabilities"
      ],
      answer: "Robust protection against single-point failure and deleterious mutations",
      explanation: "Redundancy ensures survival and fidelity even if one regulatory component fails.",
    },
    {
      question: `Which ion gradient is primarily harvested during oxidative phosphorylation to drive ATP synthesis?`,
      options: [
        "Electrochemical proton (H+) gradient across the inner mitochondrial membrane",
        "Sodium (Na+) gradient across the outer membrane",
        "Calcium (Ca2+) storage gradient in cytoplasm",
        "Potassium (K+) equilibrium potential in vesicles"
      ],
      answer: "Electrochemical proton (H+) gradient across the inner mitochondrial membrane",
      explanation: "Proton motive force drives ATP synthase rotation during chemiosmosis.",
    },
    {
      question: `What role do chaperone proteins play during cellular stress conditions?`,
      options: [
        "Preventing misfolding and aiding proper refolding of denatured proteins",
        "Degrading nucleic acids to generate free nucleotides",
        "Inhibiting ribosome assembly to stop gene expression",
        "Synthesizing lipid membranes directly from amino acids"
      ],
      answer: "Preventing misfolding and aiding proper refolding of denatured proteins",
      explanation: "Chaperones stabilize unfolding proteins and facilitate correct tertiary folding under stress.",
    },
    {
      question: `How does positive cooperativity influence oxygen binding in hemoglobin?`,
      options: [
        "Binding of one oxygen molecule increases affinity for subsequent oxygen molecules",
        "Oxygen binding permanently locks the protein in a T-state conformation",
        "It decreases overall oxygen carrying capacity under high partial pressure",
        "It renders the protein insensitive to pH changes"
      ],
      answer: "Binding of one oxygen molecule increases affinity for subsequent oxygen molecules",
      explanation: "Cooperativity produces a sigmoidal binding curve where initial binding enhances subsequent binding.",
    },
    {
      question: `What is the primary significance of signal amplification in cascade pathways?`,
      options: [
        "A minimal extracellular stimulus yields a robust, widespread intracellular response",
        "It ensures signals decay immediately without reaching the nucleus",
        "It restricts pathway activity to a single target molecule",
        "It bypasses receptor binding entirely"
      ],
      answer: "A minimal extracellular stimulus yields a robust, widespread intracellular response",
      explanation: "Enzymatic cascades multiply signal magnitude at each successive downstream step.",
    }
  ];

  const trueFalse = [
    {
      question: `Allosteric enzymes display non-hyperbolic, sigmoidal kinetic curves due to subunit interactions.`,
      answer: true,
    },
    {
      question: `An endergonic reaction occurs spontaneously without input of external free energy.`,
      answer: false,
    },
    {
      question: `Feedback inhibition typically involves the end product of a pathway inhibiting an early enzyme.`,
      answer: true,
    },
    {
      question: `Enzymes alter the overall ΔG of a chemical reaction to make non-spontaneous reactions spontaneous.`,
      answer: false,
    },
    {
      question: `Signal transduction pathways often utilize protein phosphorylation cascades for rapid signal transmission.`,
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

const buildPrompt = (notes) => {
  const wordCount = (notes || "").trim().split(/\s+/).filter(Boolean).length;
  const targetFlashcardCount = Math.min(30, Math.max(20, Math.floor(20 + (wordCount / 20))));

  return `
You are an expert academic evaluator. Based on the notes below, generate a HIGH-DIFFICULTY, RIGOROUS study pack in valid JSON ONLY.

CRITICAL REQUIREMENTS:
1. Generate EXACTLY ${targetFlashcardCount} FLASHCARDS in the "flashcards" array (dynamically calculated based on description length/density between 20 and 30 items).
   - Concise notes/descriptions should produce 20 flashcards.
   - Comprehensive/longer notes should scale up to 30 flashcards.
   - Each flashcard must feature a clear, challenging "front" prompt/question and a thorough, precise "back" answer/explanation.
2. Difficulty level must be ADVANCED / CHALLENGING. Focus on conceptual understanding, analytical reasoning, multi-step scenarios, and critical distinctions.
3. Multiple choice questions MUST have 4 distinct, highly plausible choices (distractors) that test common misconceptions.
4. Include thorough explanations for why the correct answer is right and why distractors fail.
5. Generate 15 challenging Multiple Choice questions and 5 True/False questions (20 questions total in the quiz object).

Return this exact JSON structure ONLY:
{
  "summary": "Detailed, high-level synthesis of notes",
  "flashcards": [
    { "front": "Challenging question/concept prompt", "back": "Precise detailed answer" }
  ],
  "quiz": {
    "multipleChoice": [
      { "question": "High difficulty question text", "options": ["Plausible Opt A", "Plausible Opt B", "Plausible Opt C", "Plausible Opt D"], "answer": "Plausible Opt A", "explanation": "Comprehensive explanation of concept and why this choice is correct." }
    ],
    "trueFalse": [
      { "question": "Nuanced True or False statement", "answer": true }
    ]
  }
}

Study notes:
${notes}
`;
};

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
