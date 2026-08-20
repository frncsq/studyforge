const { geminiClient } = require("../config/gemini");
const { saveGeneratedStudyPack } = require("../models/studyMaterialModel");

// ─── Utility ────────────────────────────────────────────────────────────────

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const pick = (arr, count = 1) => shuffle(arr).slice(0, count);
const pickOne = (arr) => arr[Math.floor(Math.random() * arr.length)];
const variationId = () =>
  `${Date.now()}-${Math.random().toString(36).substring(2, 10)}`;

// ─── Randomized Pools ───────────────────────────────────────────────────────

const QUESTION_STYLES = [
  "direct_conceptual",
  "definition_based",
  "application_based",
  "scenario_based",
  "cause_and_effect",
  "comparison",
  "classification",
  "identification",
  "problem_solving",
  "prediction",
  "sequence_order",
  "relationship_based",
  "misconception_detection",
  "example_based",
  "best_explanation",
  "incorrect_statement",
  "real_world_application",
  "analogy_based",
  "prediction_outcome",
  "process_analysis",
  "function_purpose",
  "evidence_reasoning",
  "variable_isolation",
  "system_analysis",
];

const QUESTION_OPENINGS = [
  "A researcher observes that",
  "Consider the following situation:",
  "Why would",
  "What would most likely happen if",
  "Which explanation best accounts for",
  "A student claims that",
  "Suppose that",
  "How would X change if",
  "Which example demonstrates",
  "Which relationship is correctly described",
  "What can be inferred from",
  "Which situation best illustrates",
  "A common misconception is",
  "If X were removed, what would happen",
  "Which statement would best distinguish",
  "Explain why",
  "How does",
  "Which statement best describes",
  "In which situation would",
  "Identify the correct statement about",
  "Based on the passage, which",
  "A teacher demonstrates that",
  "In an experiment,",
  "Which analogy best represents",
  "What is the primary role of",
  "Which sequence correctly shows",
  "If we compare",
  "Which condition would cause",
  "What evidence supports the claim that",
  "During a laboratory investigation,",
  "A system is described where",
  "Which factor most directly influences",
  "What distinguishes",
  "According to the principles described",
  "In a real-world context,",
  "Which scenario would result in",
  "What conclusion can be drawn",
  "The following observation was made:",
  "Which principle explains why",
  "If the process were disrupted at",
];

const FLASHCARD_STYLES = [
  "definition",
  "concept_explanation",
  "comparison",
  "cause_effect",
  "example",
  "application",
  "recall",
  "relationship",
  "misconception",
  "process",
  "identification",
  "fill_blank",
  "true_false",
  "keyword",
  "reverse",
  "classification",
  "function_purpose",
  "scenario",
];

const WORDING_STYLES = [
  "formal_academic",
  "conversational_tutorial",
  "exam_prep_concise",
  "textbook_explanatory",
  "clinical_precise",
  "socratic_questioning",
  "narrative_contextual",
];

const DISTRACTOR_STRATEGIES = [
  "common_misconceptions",
  "opposite_effects",
  "partial_truths",
  "wrong_terminology",
  "plausible_but_wrong_scope",
  "reversed_cause_effect",
  "oversimplified",
  "mixing_concepts",
];

const DIFFICULTY_DISTRIBUTIONS = [
  { easy: 0.25, medium: 0.50, hard: 0.25 },
  { easy: 0.30, medium: 0.45, hard: 0.25 },
  { easy: 0.20, medium: 0.50, hard: 0.30 },
  { easy: 0.35, medium: 0.40, hard: 0.25 },
  { easy: 0.20, medium: 0.40, hard: 0.40 },
  { easy: 0.30, medium: 0.35, hard: 0.35 },
  { easy: 0.15, medium: 0.55, hard: 0.30 },
];

// ─── Domain Knowledge Base ──────────────────────────────────────────────────

const DOMAIN_PROFILES = {
  biology: {
    keywords: [
      "cell", "tissue", "organ", "organism", "photosynthesis", "respiration",
      "dna", "rna", "protein", "enzyme", "mitosis", "meiosis", "evolution",
      "ecology", "genetics", "species", "bacteria", "virus", "membrane",
      "nucleus", "mitochondria", "chloroplast", "chromosome", "gene",
      "metabolism", "synthesis", "decomposition", "symbiosis", "predator",
      "prey", "habitat", "ecosystem", "biodiversity", "cellular", "molecular",
      "anatomy", "physiology", "reproduction", "homeostasis", "stimulus",
      "response", "adaptation", "classification", "kingdom", "phylum",
      "photosynthesis", "cellular respiration", "food chain", "food web",
      "skeletal", "muscular", "nervous", "circulatory", "respiratory",
    ],
    preferredStyles: [
      "identification", "cause_and_effect", "process_analysis",
      "comparison", "classification", "function_purpose",
      "real_world_application", "cause_and_effect", "relationship_based",
    ],
    preferredFlashcardFormats: [
      "definition", "cause_effect", "process", "comparison",
      "identification", "application", "relationship", "misconception",
    ],
    scenarioUseful: true,
    calculationsUseful: false,
    defaultDifficulty: { easy: 0.30, medium: 0.45, hard: 0.25 },
  },
  history: {
    keywords: [
      "war", "revolution", "empire", "democracy", "civilization", "colony",
      "independence", "treaty", "alliance", "invasion", "reformation",
      "renaissance", "enlightenment", "imperialism", "nationalism", "era",
      "century", "dynasty", "kingdom", "republic", "federal", "monarchy",
      "constitution", "legislation", "coup", "abolition", "suffrage",
      "depression", "recession", "industrial", "agricultural", "trade",
      "colonial", "indigenous", "migration", "diaspora", "genocide",
    ],
    preferredStyles: [
      "cause_and_effect", "comparison", "sequence_order",
      "evidence_reasoning", "prediction_outcome", "best_explanation",
      "real_world_application", "relationship_based",
    ],
    preferredFlashcardFormats: [
      "definition", "cause_effect", "comparison", "process",
      "application", "relationship", "scenario", "misconception",
    ],
    scenarioUseful: true,
    calculationsUseful: false,
    defaultDifficulty: { easy: 0.30, medium: 0.45, hard: 0.25 },
  },
  mathematics: {
    keywords: [
      "equation", "function", "derivative", "integral", "matrix", "vector",
      "probability", "statistics", "theorem", "proof", "formula", "graph",
      "variable", "coefficient", "exponent", "polynomial", "quadratic",
      "linear", "factor", "root", "slope", "intercept", "domain", "range",
      "limit", "convergence", "series", "sequence", "set", "subset",
      "infinity", "logarithm", "trigonometric", "sine", "cosine",
    ],
    preferredStyles: [
      "problem_solving", "application_based", "identification",
      "sequence_order", "incorrect_statement", "variable_isolation",
      "process_analysis", "direct_conceptual",
    ],
    preferredFlashcardFormats: [
      "definition", "process", "recall", "application",
      "example", "relationship", "function_purpose", "comparison",
    ],
    scenarioUseful: false,
    calculationsUseful: true,
    defaultDifficulty: { easy: 0.25, medium: 0.45, hard: 0.30 },
  },
  programming: {
    keywords: [
      "function", "variable", "array", "loop", "class", "object", "method",
      "interface", "module", "import", "export", "async", "await", "promise",
      "callback", "closure", "prototype", "inheritance", "polymorphism",
      "encapsulation", "abstraction", "algorithm", "recursion", "debug",
      "compile", "runtime", "exception", "error", "syntax", "semantic",
      "api", "database", "query", "server", "client", "http", "rest",
      "component", "state", "props", "render", "dom", "event",
      "typescript", "javascript", "python", "java", "react", "node",
      "git", "branch", "merge", "commit", "repository",
    ],
    preferredStyles: [
      "identification", "problem_solving", "cause_and_effect",
      "best_explanation", "incorrect_statement", "application_based",
      "prediction_outcome", "process_analysis",
    ],
    preferredFlashcardFormats: [
      "definition", "process", "application", "comparison",
      "example", "recall", "function_purpose", "scenario",
    ],
    scenarioUseful: true,
    calculationsUseful: false,
    defaultDifficulty: { easy: 0.25, medium: 0.50, hard: 0.25 },
  },
  literature: {
    keywords: [
      "metaphor", "simile", "symbolism", "allegory", "irony", "theme",
      "motif", "protagonist", "antagonist", "narrator", "point of view",
      "setting", "conflict", "climax", "resolution", "denouement",
      "stanza", "verse", "rhyme", "meter", "imagery", "diction", "tone",
      "mood", "foreshadowing", "flashback", "allusion", "personification",
      "hyperbole", "onomatopoeia", "alliteration", "assonance",
      "genre", "novel", "poem", "play", "drama", "tragedy", "comedy",
      "satire", "parody", "epic", "sonnet", "haiku",
    ],
    preferredStyles: [
      "evidence_reasoning", "comparison", "best_explanation",
      "misconception_detection", "relationship_based", "example_based",
      "cause_and_effect", "analogy_based",
    ],
    preferredFlashcardFormats: [
      "definition", "comparison", "example", "application",
      "relationship", "misconception", "scenario", "recall",
    ],
    scenarioUseful: false,
    calculationsUseful: false,
    defaultDifficulty: { easy: 0.30, medium: 0.45, hard: 0.25 },
  },
  physics: {
    keywords: [
      "force", "energy", "velocity", "acceleration", "momentum", "gravity",
      "friction", "mass", "weight", "inertia", "thermodynamics", "entropy",
      "electromagnetic", "radiation", "wavelength", "frequency", "amplitude",
      "circuit", "voltage", "current", "resistance", "power", "work",
      "torque", "rotation", "angular", "kinetic", "potential", "elastic",
      "newton", "joule", "watt", "pascal", "coulomb", "henry",
      "quantum", "relativity", "photon", "electron", "proton", "neutron",
      "nuclear", "fission", "fusion", "wave", "optics", "lens",
    ],
    preferredStyles: [
      "problem_solving", "cause_and_effect", "application_based",
      "identification", "variable_isolation", "prediction_outcome",
      "system_analysis", "comparison",
    ],
    preferredFlashcardFormats: [
      "definition", "process", "application", "comparison",
      "cause_effect", "recall", "relationship", "example",
    ],
    scenarioUseful: true,
    calculationsUseful: true,
    defaultDifficulty: { easy: 0.25, medium: 0.45, hard: 0.30 },
  },
  chemistry: {
    keywords: [
      "atom", "molecule", "element", "compound", "reaction", "bond",
      "ionic", "covalent", "metallic", "acid", "base", "ph", "solution",
      "concentration", "mole", "stoichiometry", "oxidation", "reduction",
      "equilibrium", "catalyst", "activation energy", "enthalpy", "entropy",
      "organic", "inorganic", "polymer", "hydrocarbon", "functional group",
      "periodic", "electron", "orbital", "valence", "isotope",
      "precipitate", "titration", "electrolysis", "distillation",
    ],
    preferredStyles: [
      "identification", "cause_and_effect", "problem_solving",
      "application_based", "process_analysis", "comparison",
      "variable_isolation", "system_analysis",
    ],
    preferredFlashcardFormats: [
      "definition", "process", "cause_effect", "comparison",
      "application", "recall", "relationship", "identification",
    ],
    scenarioUseful: true,
    calculationsUseful: true,
    defaultDifficulty: { easy: 0.25, medium: 0.45, hard: 0.30 },
  },
  economics: {
    keywords: [
      "supply", "demand", "inflation", "deflation", "gdp", "unemployment",
      "fiscal", "monetary", "market", "competition", "monopoly", "oligopoly",
      "elasticity", "subsidy", "tariff", "tax", "budget", "trade",
      "currency", "exchange rate", "interest rate", "investment", "savings",
      "consumption", "production", "cost", "revenue", "profit", "loss",
      "opportunity cost", "scarcity", "utility", "marginal", "aggregate",
    ],
    preferredStyles: [
      "cause_and_effect", "application_based", "comparison",
      "problem_solving", "prediction_outcome", "real_world_application",
      "system_analysis", "best_explanation",
    ],
    preferredFlashcardFormats: [
      "definition", "cause_effect", "comparison", "application",
      "example", "process", "relationship", "scenario",
    ],
    scenarioUseful: true,
    calculationsUseful: true,
    defaultDifficulty: { easy: 0.30, medium: 0.45, hard: 0.25 },
  },
  psychology: {
    keywords: [
      "cognitive", "behavioral", "stimulus", "response", "conditioning",
      "reinforcement", "punishment", "memory", "perception", "emotion",
      "motivation", "personality", "intelligence", "consciousness",
      "subconscious", "defense mechanism", "psychoanalysis", "therapy",
      "anxiety", "depression", "disorder", "development", "social",
      "group", "conformity", "obedience", "aggression", "empathy",
      "neuron", "synapse", "neurotransmitter", "serotonin", "dopamine",
      "hormone", "cortex", "hippocampus", "amygdala",
    ],
    preferredStyles: [
      "cause_and_effect", "identification", "comparison",
      "misconception_detection", "application_based", "evidence_reasoning",
      "best_explanation", "real_world_application",
    ],
    preferredFlashcardFormats: [
      "definition", "cause_effect", "comparison", "misconception",
      "application", "example", "relationship", "scenario",
    ],
    scenarioUseful: true,
    calculationsUseful: false,
    defaultDifficulty: { easy: 0.30, medium: 0.45, hard: 0.25 },
  },
};

const DEFAULT_DOMAIN = {
  keywords: [],
  preferredStyles: [...QUESTION_STYLES],
  preferredFlashcardFormats: [...FLASHCARD_STYLES],
  scenarioUseful: true,
  calculationsUseful: false,
  defaultDifficulty: { easy: 0.30, medium: 0.45, hard: 0.25 },
};

// ─── Topic Analysis ─────────────────────────────────────────────────────────

function analyzeTopic(notes) {
  const lower = (notes || "").toLowerCase();
  let matchedDomain = null;
  let bestScore = 0;

  for (const [domain, profile] of Object.entries(DOMAIN_PROFILES)) {
    let score = 0;
    for (const kw of profile.keywords) {
      if (lower.includes(kw.toLowerCase())) score++;
    }
    if (score > bestScore) {
      bestScore = score;
      matchedDomain = domain;
    }
  }

  const domain = matchedDomain
    ? DOMAIN_PROFILES[matchedDomain]
    : DEFAULT_DOMAIN;

  // Extract key noun phrases / concepts from first ~500 chars
  const textSlice = notes.slice(0, 800);
  const capitalized = textSlice.match(
    /\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*/g
  ) || [];
  const stopwords = new Set([
    "The", "This", "That", "With", "From", "They", "These", "Which",
    "What", "When", "Where", "Your", "Their", "There", "Here", "How",
    "Some", "Many", "Most", "Each", "Every", "Both", "Other", "Such",
    "Into", "Over", "Also", "Very", "Then", "Than", "Thus", "Hence",
    "But", "And", "For", "Not", "All", "Can", "Will", "Just", "About",
    "Like", "More", "After", "Before", "Between", "Through", "During",
    "Under", "Above", "Below", "Should", "Would", "Could", "May",
    "Might", "Must", "Shall", "While", "Although", "Because", "Since",
    "Until", "Unless", "Whether", "However", "Therefore", "Meanwhile",
  ]);
  const concepts = [
    ...new Set(
      capitalized.filter((w) => !stopwords.has(w) && w.length > 2)
    ),
  ].slice(0, 12);

  // If few concepts found, extract frequent meaningful words
  if (concepts.length < 4) {
    const words = lower
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 4 && !stopwords.has(w));
    const freq = {};
    for (const w of words) freq[w] = (freq[w] || 0) + 1;
    const top = Object.entries(freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([w]) => w);
    concepts.push(...top);
  }

  return {
    domain: matchedDomain || "general",
    domainProfile: domain,
    concepts,
  };
}

// ─── Strategy Builder ───────────────────────────────────────────────────────

function buildGenerationStrategy(notes) {
  const { domain, domainProfile, concepts } = analyzeTopic(notes);

  const diffDist = pickOne(DIFFICULTY_DISTRIBUTIONS);
  const wording = pickOne(WORDING_STYLES);
  const distractor = pickOne(DISTRACTOR_STRATEGIES);

  // Select question styles: 60-80% from domain-preferred, rest from general pool
  const preferredCount = Math.floor(
    3 + Math.random() * 3
  );
  const generalCount = Math.floor(2 + Math.random() * 2);
  const questionStyles = [
    ...pick(domainProfile.preferredStyles, preferredCount),
    ...pick(QUESTION_STYLES, generalCount),
  ];

  // Select flashcard styles: mix domain-preferred + general
  const fcPreferredCount = Math.floor(3 + Math.random() * 3);
  const fcGeneralCount = Math.floor(2 + Math.random() * 2);
  const flashcardStyles = [
    ...pick(domainProfile.preferredFlashcardFormats, fcPreferredCount),
    ...pick(FLASHCARD_STYLES, fcGeneralCount),
  ];

  // Quiz format distribution (varies slightly each time)
  const mcPct = 0.25 + Math.random() * 0.15; // 25-40%
  const tfPct = 0.10 + Math.random() * 0.10; // 10-20%
  const fbPct = 0.08 + Math.random() * 0.08; // 8-16%
  const idPct = 0.08 + Math.random() * 0.08; // 8-16%
  const remaining = 1 - mcPct - tfPct - fbPct - idPct;
  const scenarioPct = remaining * 0.5;
  const matchingPct = remaining * 0.25;
  const orderingPct = remaining * 0.25;

  // Concept selection: pick 6-10 primary concepts
  const primaryConcepts = pick(concepts, Math.min(concepts.length, 6 + Math.floor(Math.random() * 5)));

  // Openings: select a varied subset
  const openings = pick(QUESTION_OPENINGS, 10 + Math.floor(Math.random() * 6));

  // Scenario usage ratio
  const scenarioRatio = domainProfile.scenarioUseful
    ? 0.2 + Math.random() * 0.2
    : 0.05 + Math.random() * 0.1;

  const vid = variationId();

  return {
    variationId: vid,
    domain,
    wordingStyle: wording,
    distractorStrategy: distractor,
    questionStyles,
    flashcardStyles,
    primaryConcepts,
    openings,
    difficultyDistribution: diffDist,
    quizFormatDistribution: {
      multipleChoice: Math.round(mcPct * 25),
      trueFalse: Math.round(tfPct * 25),
      fillBlank: Math.round(fbPct * 25),
      identification: Math.round(idPct * 25),
      scenario: Math.round(scenarioPct * 25),
      matching: Math.round(matchingPct * 25),
      ordering: Math.round(orderingPct * 25),
    },
    scenarioRatio,
    calculationsUseful: domainProfile.calculationsUseful,
    temperature: 0.9 + Math.random() * 0.3, // 0.9 – 1.2
  };
}

// ─── Prompt Builder ─────────────────────────────────────────────────────────

function buildPrompt(notes, strategy) {
  const s = strategy;

  const styleDescriptions = s.questionStyles
    .map((st) => {
      const map = {
        direct_conceptual:
          "Straightforward questions testing core understanding of a concept",
        definition_based:
          "Questions asking to define or explain the meaning of a term",
        application_based:
          "Questions requiring the learner to apply knowledge to a new context",
        scenario_based:
          "Questions presenting a short situation that requires applying concepts to determine an outcome",
        cause_and_effect:
          "Questions exploring why something happens and what results from it",
        comparison:
          "Questions asking to compare, contrast, or distinguish between concepts",
        classification:
          "Questions requiring categorization or sorting of items/concepts",
        identification:
          "Questions asking to identify a concept, structure, process, or term from a description",
        problem_solving:
          "Questions requiring multi-step reasoning or calculation to arrive at an answer",
        prediction:
          "Questions asking what would happen under specific conditions or changes",
        sequence_order:
          "Questions requiring correct ordering of steps, events, or processes",
        relationship_based:
          "Questions exploring how two or more concepts are connected or related",
        misconception_detection:
          "Questions that present a common wrong belief and ask to identify or correct it",
        example_based:
          "Questions providing an example and asking what concept it illustrates",
        best_explanation:
          "Questions presenting multiple possible explanations and asking to choose the best one",
        incorrect_statement:
          "Questions where the task is to identify which statement is FALSE or inaccurate",
        real_world_application:
          "Questions connecting academic concepts to real-world situations or current events",
        analogy_based:
          "Questions using analogies to test understanding of relationships between concepts",
        prediction_outcome:
          "Questions predicting what outcome results from a described change or intervention",
        process_analysis:
          "Questions breaking down a process into its steps and analyzing what each does",
        function_purpose:
          "Questions about what something does, why it exists, or what purpose it serves",
        evidence_reasoning:
          "Questions providing evidence or data and asking to draw conclusions",
        variable_isolation:
          "Questions about what happens when one variable changes while others stay constant",
        system_analysis:
          "Questions analyzing how components of a system interact and produce emergent behavior",
      };
      return `  • ${st.replace(/_/g, " ")}: ${map[st] || st}`;
    })
    .join("\n");

  const flashcardStyleDescriptions = s.flashcardStyles
    .map((fs) => {
      const map = {
        definition:
          'Front: term or concept. Back: concise definition or explanation.',
        concept_explanation:
          'Front: "Why does X matter?" or "What is the significance of X?" Back: Explanation of importance or role.',
        comparison:
          'Front: "X vs. Y" or "How do X and Y differ?" Back: Key differences explained concisely.',
        cause_effect:
          'Front: "What happens when X is removed/increased?" Back: The downstream effect.',
        example:
          'Front: "Give an example of X." Back: A concrete example with brief context.',
        application:
          'Front: A practical scenario requiring knowledge. Back: The correct application or outcome.',
        recall:
          'Front: A direct recall prompt. Back: The specific fact or detail.',
        relationship:
          'Front: "How are X and Y connected?" Back: Explanation of the relationship.',
        misconception:
          'Front: "True or false: [common wrong statement]." Back: "False. [correct explanation]."',
        process:
          'Front: A process name or "What are the steps of X?" Back: Numbered or concise step list.',
        identification:
          'Front: A description. Back: The term or concept being described.',
        fill_blank:
          'Front: A sentence with a key blank. Back: The missing term.',
        true_false:
          'Front: A statement to evaluate. Back: True or False with brief justification.',
        keyword:
          'Front: A clue or description. Back: The key term.',
        reverse:
          'Front: The answer or definition. Back: The question or term it answers.',
        classification:
          'Front: "Which category does X belong to?" Back: The category with brief reasoning.',
        function_purpose:
          'Front: "What is the function of X?" Back: The role or purpose.',
        scenario:
          'Front: A brief scenario. Back: The correct response or outcome.',
      };
      return `    • ${fs.replace(/_/g, " ")}: ${map[fs] || fs}`;
    })
    .join("\n");

  const formatDistribution = Object.entries(s.quizFormatDistribution)
    .map(([k, v]) => `  • ${k.replace(/([A-Z])/g, " $1").trim()}: ${v} questions`)
    .join("\n");

  const selectedConcepts = s.primaryConcepts
    .map((c, i) => `  ${i + 1}. ${c}`)
    .join("\n");

  const openingsList = s.openings
    .map((o) => `    • ${o}`)
    .join("\n");

  return `You are the AI content generation engine for StudyForge, generating a COMPLETELY UNIQUE study session.

═══════════════════════════════════════════════════════════
GENERATION ID: ${s.variationId}
DOMAIN: ${s.domain}
WORDING STYLE: ${s.wordingStyle.replace(/_/g, " ")}
DISTRACTOR STRATEGY: ${s.distractorStrategy.replace(/_/g, " ")}
═══════════════════════════════════════════════════════════

CRITICAL: This generation must be COMPLETELY DIFFERENT from any previous generation. You are creating a FRESH, INDEPENDENT set of study materials.

═══════════════════════════════════════════════════════════
STEP 1: CONCEPT MAP
═══════════════════════════════════════════════════════════

Analyze the study material and identify key concepts. Your PRIMARY concepts for THIS generation are:

${selectedConcepts}

You MUST build quiz questions and flashcards around these specific concepts. Do NOT default to the most obvious or surface-level concepts. Dig into specific details, relationships, and applications.

Also explore secondary concepts from the material that support understanding of the primary concepts.

═══════════════════════════════════════════════════════════
STEP 2: QUIZ GENERATION
═══════════════════════════════════════════════════════════

Generate exactly 25 quiz questions.

FORMAT DISTRIBUTION (follow these counts):
${formatDistribution}

IMPORTANT RULES FOR QUIZ:
- NEVER use "What is..." as more than 2 questions in the entire quiz.
- Every question MUST use a DIFFERENT opening structure.
- Randomize which option (A/B/C/D) is the correct answer across the quiz.
- NEVER make the correct answer always the same position.
- Distractors must be conceptually plausible — NOT obviously wrong.
- Use the distractor strategy: ${s.distractorStrategy.replace(/_/g, " ")}
- Vary question length: mix short and long questions.
- Correct answer position distribution: roughly equal across A/B/C/D.

REQUIRED QUESTION STYLES (mix these throughout):
${styleDescriptions}

ALLOWED QUESTION OPENINGS (use these, NOT repetitive "What is..." patterns):
${openingsList}

DIFFICULTY DISTRIBUTION:
  • Easy (basic recall, recognition): approximately ${Math.round(s.difficultyDistribution.easy * 25)} questions
  • Medium (understanding, application, comparison): approximately ${Math.round(s.difficultyDistribution.medium * 25)} questions
  • Hard (analysis, multi-step reasoning, scenarios, inference): approximately ${Math.round(s.difficultyDistribution.hard * 25)} questions

For each difficulty level:
  Easy: Direct recall, identify a term, true/false basics
  Medium: Explain relationships, compare concepts, apply to a context
  Hard: Multi-step analysis, predict outcomes of changes, detect misconceptions, interpret scenarios

MULTIPLE CHOICE RULES:
- Always 4 plausible options
- Distractors should be common misconceptions or partial truths
- Avoid grammatical clues (wrong length, different structure)
- NEVER use "all of the above" or "none of the above" unless absolutely necessary

SCENARIO QUESTIONS:
- Present realistic situations requiring application
- Each scenario must be specific to the topic, not generic

FILL IN THE BLANK:
- Hide important technical terms, not filler words
- The blank should test meaningful knowledge

MATCHING TYPE:
- Include "pairs" array: [{"item": "term", "match": "definition"}]
- Use 5 pairs per matching question
- Terms and definitions must be directly from the material

ORDERING/SEQUENCE:
- Include "items" array and "correctOrder" array
- Use real process steps from the material
- Shuffle the items array (the user must reorder them)

TRUE/FALSE:
- Approximately half should be false
- False statements must be plausible (subtle errors, not obviously wrong)

═══════════════════════════════════════════════════════════
STEP 3: FLASHCARD GENERATION
═══════════════════════════════════════════════════════════

Generate between 15-30 flashcards.

CRITICAL: Flashcards must use DIFFERENT formats from quiz questions. Do NOT simply convert quiz questions into flashcard format.

FLASHCARD FORMATS FOR THIS GENERATION:
${flashcardStyleDescriptions}

RULES:
- Never let one format exceed 35% of all flashcards
- Each card must be self-contained (understandable without external context)
- Answers should be concise but complete (1-3 sentences max)
- Flashcards should test RECALL, not recognition
- Mix conceptual understanding with factual recall
- Include at least 2 misconception cards
- Include at least 2 comparison cards if the topic supports it

CONCEPT COVERAGE:
- Distribute flashcards across the primary concepts listed above
- Do NOT cluster all cards around one concept
- Cover specific details, not just broad themes
- Connect related concepts where possible

═══════════════════════════════════════════════════════════
STEP 4: CROSS-CHECK
═══════════════════════════════════════════════════════════

Before finalizing:
- Verify NO two quiz questions test the same concept in the same way
- Verify flashcards do not duplicate quiz questions
- Verify difficulty distribution is followed
- Verify all 25 quiz questions have plausible options (for MC/scenario types)
- Verify correct answer positions are balanced
- Verify question openings are diverse

═══════════════════════════════════════════════════════════
OUTPUT FORMAT
═══════════════════════════════════════════════════════════

Return ONLY valid JSON. No markdown, no explanations.

{
  "flashcards": [
    {
      "question": "front of card",
      "answer": "back of card",
      "type": "one of the flashcard format types above"
    }
  ],
  "quiz": [
    {
      "type": "multiple_choice | true_false | fill_blank | identification | matching | scenario | ordering",
      "question": "question text",
      "options": ["Opt1", "Opt2", "Opt3", "Opt4"],
      "answer": "correct answer",
      "explanation": "why this is correct",
      "difficulty": "easy | medium | hard",
      "pairs": [{"item": "A", "match": "B"}],
      "items": ["step1", "step2"],
      "correctOrder": ["step1", "step2"]
    }
  ]
}

Study Material:

${notes}`;
}

// ─── Validation & Deduplication ─────────────────────────────────────────────

function normalizeText(text) {
  return (text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function questionSimilarity(q1, q2) {
  const n1 = normalizeText(q1);
  const n2 = normalizeText(q2);

  // Exact match
  if (n1 === n2) return 1.0;

  // Jaccard similarity on word sets
  const words1 = new Set(n1.split(" "));
  const words2 = new Set(n2.split(" "));
  const intersection = new Set([...words1].filter((w) => words2.has(w)));
  const union = new Set([...words1, ...words2]);
  const jaccard = union.size > 0 ? intersection.size / union.size : 0;

  // Check if they contain the same key terms (conceptual overlap)
  const key1 = n1
    .replace(/\b(what|which|how|why|does|do|is|are|the|a|an|of|in|on|at|to|for|with|that|this|from|by|would|could|should|best|following|statement|example|situation)\b/g, "")
    .trim();
  const key2 = n2
    .replace(/\b(what|which|how|why|does|do|is|are|the|a|an|of|in|on|at|to|for|with|that|this|from|by|would|could|should|best|following|statement|example|situation)\b/g, "")
    .trim();

  const kw1 = new Set(key1.split(" ").filter((w) => w.length > 3));
  const kw2 = new Set(key2.split(" ").filter((w) => w.length > 3));
  const kwIntersect = new Set([...kw1].filter((w) => kw2.has(w)));
  const kwUnion = new Set([...kw1, ...kw2]);
  const kwSimilarity = kwUnion.size > 0 ? kwIntersect.size / kwUnion.size : 0;

  return Math.max(jaccard, kwSimilarity);
}

function deduplicateQuiz(quiz, threshold = 0.65) {
  const kept = [];
  for (const q of quiz) {
    let isDuplicate = false;
    for (const existing of kept) {
      if (questionSimilarity(q.question, existing.question) > threshold) {
        isDuplicate = true;
        break;
      }
    }
    if (!isDuplicate) {
      kept.push(q);
    }
  }
  return kept;
}

function deduplicateFlashcards(flashcards, threshold = 0.60) {
  const kept = [];
  for (const card of flashcards) {
    let isDuplicate = false;
    for (const existing of kept) {
      const qSim = questionSimilarity(card.question, existing.question);
      const aSim = questionSimilarity(card.answer, existing.answer);
      if (qSim > threshold || (qSim > 0.4 && aSim > 0.5)) {
        isDuplicate = true;
        break;
      }
    }
    if (!isDuplicate) {
      kept.push(card);
    }
  }
  return kept;
}

function validateQuizQuestions(quiz) {
  const validTypes = [
    "multiple_choice",
    "true_false",
    "fill_blank",
    "identification",
    "matching",
    "scenario",
    "ordering",
  ];

  return quiz
    .filter((q) => {
      if (!q.question || q.question.trim().length < 5) return false;
      if (!validTypes.includes(q.type)) {
        // Attempt to infer type
        if (q.options && q.options.length === 2) q.type = "true_false";
        else if (q.options && q.options.length > 0) q.type = "multiple_choice";
        else if (q.pairs && q.pairs.length > 0) q.type = "matching";
        else if (q.items && q.items.length > 0) q.type = "ordering";
        else q.type = "identification";
      }
      return true;
    })
    .map((q) => ({
      ...q,
      type: q.type || "multiple_choice",
      question: q.question.trim(),
      answer: String(q.answer || "").trim(),
      explanation: String(q.explanation || "").trim(),
      difficulty: ["easy", "medium", "hard"].includes(q.difficulty)
        ? q.difficulty
        : "medium",
    }));
}

function validateFlashcards(cards) {
  return cards.filter(
    (c) =>
      c.question &&
      c.question.trim().length > 3 &&
      c.answer &&
      c.answer.trim().length > 1
  );
}

function runQualityChecks(quiz, flashcards) {
  // Check for excessive same-type concentration
  const typeCounts = {};
  for (const q of quiz) {
    typeCounts[q.type] = (typeCounts[q.type] || 0) + 1;
  }

  // Check difficulty distribution
  const diffCounts = { easy: 0, medium: 0, hard: 0 };
  for (const q of quiz) {
    diffCounts[q.difficulty] = (diffCounts[q.difficulty] || 0) + 1;
  }

  // Check answer position balance for multiple choice
  const mcPositions = { 0: 0, 1: 0, 2: 0, 3: 0 };
  for (const q of quiz) {
    if (
      q.type === "multiple_choice" &&
      Array.isArray(q.options) &&
      q.options.length > 0
    ) {
      const correctIdx = q.options.findIndex(
        (o) => normalizeText(o) === normalizeText(q.answer)
      );
      if (correctIdx >= 0) mcPositions[correctIdx]++;
    }
  }

  return {
    typeDistribution: typeCounts,
    difficultyDistribution: diffCounts,
    answerPositionDistribution: mcPositions,
    quizCount: quiz.length,
    flashcardCount: flashcards.length,
  };
}

// ─── Post-Generation Processing ─────────────────────────────────────────────

function processGeneratedContent(parsed, strategy) {
  let flashcards = validateFlashcards(parsed.flashcards || []);
  let quiz = validateQuizQuestions(parsed.quiz || []);

  // Deduplicate within quiz
  quiz = deduplicateQuiz(quiz, 0.65);

  // Deduplicate within flashcards
  flashcards = deduplicateFlashcards(flashcards, 0.60);

  // Cross-check: remove flashcards too similar to quiz questions
  const quizQuestions = quiz.map((q) => normalizeText(q.question));
  flashcards = flashcards.filter((fc) => {
    const fcText = normalizeText(fc.question);
    return !quizQuestions.some((qq) => questionSimilarity(qq, fcText) > 0.55);
  });

  // Ensure minimum content
  if (quiz.length < 15) {
    console.warn(
      `⚠️ Quiz validation produced only ${quiz.length} questions (minimum 15).`
    );
  }

  if (flashcards.length < 10) {
    console.warn(
      `⚠️ Flashcard validation produced only ${flashcards.length} cards (minimum 10).`
    );
  }

  const qualityReport = runQualityChecks(quiz, flashcards);

  return {
    summary:
      typeof parsed.summary === "string"
        ? parsed.summary.trim()
        : "Generated study summary based on submitted notes.",
    flashcards,
    quiz: {
      allQuestions: quiz,
      multipleChoice: quiz.filter(
        (q) =>
          q.type === "multiple_choice" ||
          q.type === "scenario" ||
          q.type === "fill_blank" ||
          q.type === "identification" ||
          q.type === "matching" ||
          q.type === "ordering"
      ),
      trueFalse: quiz.filter((q) => q.type === "true_false"),
    },
    qualityReport,
  };
}

// ─── JSON Parser ────────────────────────────────────────────────────────────

function parseGeminiJson(rawText) {
  if (!rawText || typeof rawText !== "string") {
    throw new Error("Gemini returned no content.");
  }

  let cleaned = rawText.trim();
  if (cleaned.startsWith("```")) {
    cleaned = cleaned
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "");
  }

  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }

  const parsed = JSON.parse(cleaned);

  // Handle various response shapes
  const rawFlashcards = Array.isArray(parsed.flashcards)
    ? parsed.flashcards
    : [];
  const flashcards = rawFlashcards
    .map((card) => {
      const question = String(card.question || card.front || "").trim();
      const answer = String(card.answer || card.back || "").trim();
      const type = String(card.type || "definition").trim();
      return { question, answer, front: question, back: answer, type };
    })
    .filter((c) => c.question && c.answer);

  let rawQuiz = [];
  if (Array.isArray(parsed.quiz)) {
    rawQuiz = parsed.quiz;
  } else if (parsed.quiz && typeof parsed.quiz === "object") {
    if (Array.isArray(parsed.quiz.questions))
      rawQuiz = parsed.quiz.questions;
    else if (Array.isArray(parsed.quiz.allQuestions))
      rawQuiz = parsed.quiz.allQuestions;
    else {
      const mc = Array.isArray(parsed.quiz.multipleChoice)
        ? parsed.quiz.multipleChoice
        : [];
      const tf = Array.isArray(parsed.quiz.trueFalse)
        ? parsed.quiz.trueFalse
        : [];
      const fb = Array.isArray(parsed.quiz.fillInTheBlank)
        ? parsed.quiz.fillInTheBlank
        : [];
      const iden = Array.isArray(parsed.quiz.identification)
        ? parsed.quiz.identification
        : [];
      const mat = Array.isArray(parsed.quiz.matching)
        ? parsed.quiz.matching
        : [];
      const ord = Array.isArray(parsed.quiz.ordering)
        ? parsed.quiz.ordering
        : [];
      rawQuiz = [...mc, ...tf, ...fb, ...iden, ...mat, ...ord];
    }
  }

  const allQuestions = rawQuiz
    .map((q) => {
      const type = String(
        q.type || (q.options ? "multiple_choice" : "identification")
      ).toLowerCase();
      return {
        type,
        question: String(q.question || q.prompt || "").trim(),
        options: Array.isArray(q.options) ? q.options.map(String) : [],
        answer: String(q.answer || "").trim(),
        explanation: String(q.explanation || "").trim(),
        difficulty: String(q.difficulty || "medium").toLowerCase(),
        pairs: Array.isArray(q.pairs) ? q.pairs : [],
        items: Array.isArray(q.items) ? q.items : [],
        correctOrder: Array.isArray(q.correctOrder) ? q.correctOrder : [],
      };
    })
    .filter((q) => q.question);

  return { summary: parsed.summary, flashcards, quiz: allQuestions };
}

// ─── Fallback Generator ─────────────────────────────────────────────────────

const generateFallbackStudyContent = (notes) => {
  const cleanNotes = (notes || "").trim();
  const sentences = cleanNotes
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.replace(/[*#_-]/g, " ").trim())
    .filter((s) => s.length > 15);

  const lines = cleanNotes
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const mainTitle = (lines[0] || "Study Topic")
    .replace(/[*#_-]/g, "")
    .slice(0, 40)
    .trim();

  const words = cleanNotes.match(/[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*/g) || [];
  const uniqueTerms = Array.from(
    new Set(
      words.filter(
        (w) =>
          w.length > 3 &&
          ![
            "The", "This", "That", "With", "From", "They", "These",
            "Which", "What", "When", "Where", "Your",
          ].includes(w)
      )
    )
  );

  if (uniqueTerms.length < 3) {
    const rawWords = cleanNotes.split(/\s+/).filter((w) => w.length > 4);
    uniqueTerms.push(...Array.from(new Set(rawWords)).slice(0, 10));
  }

  const topicName = uniqueTerms[0] || mainTitle || "the study topic";
  const strategy = buildGenerationStrategy(notes);

  // ── Flashcards ──
  const targetCardCount = Math.min(
    30,
    Math.max(15, Math.floor(15 + sentences.length * 1.2))
  );
  const flashcards = [];

  const fcTemplates = [
    (term, sent) => ({
      question: `Define ${term} in the context of ${topicName}.`,
      answer: sent,
      type: "definition",
    }),
    (term, sent) => ({
      question: `What happens when ${term} is removed or disrupted?`,
      answer: `Without ${term}, ${sent.slice(0, 150)}`,
      type: "cause_effect",
    }),
    (term, sent) => ({
      question: `Compare ${term} with other related concepts in ${topicName}.`,
      answer: sent,
      type: "comparison",
    }),
    (term, sent) => ({
      question: `Describe the process involving ${term} in ${topicName}.`,
      answer: sent,
      type: "process",
    }),
    (term, sent) => ({
      question: `Identify the concept: "${sent.slice(0, 90)}..."`,
      answer: term,
      type: "identification",
    }),
    (term, sent) => ({
      question: `True or false: ${sent}`,
      answer: "True. " + sent,
      type: "true_false",
    }),
    (term, sent) => ({
      question: `How is ${term} applied in practice?`,
      answer: sent,
      type: "application",
    }),
    (term, sent) => ({
      question: `How are ${term} and other elements of ${topicName} connected?`,
      answer: sent,
      type: "relationship",
    }),
    (term, sent) => ({
      question: `Complete: "${sent.replace(new RegExp(term, "gi"), "_____")}"`,
      answer: term,
      type: "fill_blank",
    }),
    (term, sent) => ({
      question: `What is the primary function of ${term}?`,
      answer: sent,
      type: "function_purpose",
    }),
    (term, sent) => ({
      question: `A common misunderstanding about ${term} is that it is unimportant. What is the reality?`,
      answer: `${term} is actually significant because: ${sent}`,
      type: "misconception",
    }),
    (term, sent) => ({
      question: `Classify ${term} — what category or type does it belong to?`,
      answer: `${term} is classified within ${topicName}. ${sent}`,
      type: "classification",
    }),
  ];

  for (let i = 0; i < targetCardCount; i++) {
    const sent = sentences[i % sentences.length] || `Key aspect of ${topicName}.`;
    const term = uniqueTerms[i % uniqueTerms.length] || `Concept ${i + 1}`;
    const template = fcTemplates[i % fcTemplates.length];
    const card = template(term, sent);
    flashcards.push({
      question: card.question,
      answer: card.answer,
      front: card.question,
      back: card.answer,
      type: card.type,
    });
  }

  // ── Quiz ──
  const quiz = [];
  const openings = [
    "Explain why",
    "How does",
    "Which statement best describes",
    "What would happen if",
    "In which situation",
    "Identify the correct statement about",
    "A researcher observes that",
    "Suppose that",
    "Which example demonstrates",
    "What can be inferred from",
  ];

  // Multiple Choice (8)
  for (let i = 0; i < 8; i++) {
    const s = sentences[i % sentences.length] || `Key mechanism of ${topicName}.`;
    const term = uniqueTerms[i % uniqueTerms.length] || `Structure ${i + 1}`;
    const opening = openings[i % openings.length];
    const correctAns = s;
    const distractors = [
      `It inhibits ${term} activity, leading to imbalance in ${topicName}.`,
      `It functions independently without affecting ${topicName}.`,
      `It reverses the primary activation pathway.`,
    ];
    const options = shuffle([correctAns, ...distractors]);
    quiz.push({
      type: "multiple_choice",
      question: `${opening} ${term.toLowerCase()} in ${topicName}?`,
      options,
      answer: correctAns,
      explanation: `Based on the material: ${s}`,
      difficulty: i % 3 === 0 ? "easy" : i % 3 === 1 ? "medium" : "hard",
    });
  }

  // True/False (4)
  for (let i = 0; i < 4; i++) {
    const s = sentences[(i + 2) % sentences.length] || `${topicName} maintains balance.`;
    const isTrue = i % 2 === 0;
    let qText = s;
    let explanation = "The statement is supported by the material.";
    if (!isTrue) {
      qText = s.includes("is")
        ? s.replace(/\bis\b/g, "is not")
        : `Contrary to fact: ${s} does not occur normally.`;
      explanation = `This is false. The material states: ${s}`;
    }
    quiz.push({
      type: "true_false",
      question: qText,
      options: ["True", "False"],
      answer: isTrue ? "True" : "False",
      explanation,
      difficulty: i % 2 === 0 ? "easy" : "medium",
    });
  }

  // Fill in the Blank (4)
  for (let i = 0; i < 4; i++) {
    const s = sentences[(i + 4) % sentences.length] || `Concept in ${topicName}.`;
    const term = uniqueTerms[i % uniqueTerms.length] || "key term";
    quiz.push({
      type: "fill_blank",
      question: `Fill in: "${s.replace(new RegExp(term, "gi"), "_____").slice(0, 120)}"`,
      options: [],
      answer: term,
      explanation: `The missing term is ${term}.`,
      difficulty: "medium",
    });
  }

  // Identification (4)
  for (let i = 0; i < 4; i++) {
    const s = sentences[(i + 1) % sentences.length] || `Primary aspect of ${topicName}.`;
    const term = uniqueTerms[(i + 1) % uniqueTerms.length] || topicName;
    quiz.push({
      type: "identification",
      question: `Identify: "${s.slice(0, 110)}"`,
      options: [],
      answer: term,
      explanation: `This describes ${term}.`,
      difficulty: i % 2 === 0 ? "easy" : "medium",
    });
  }

  // Matching (2)
  for (let i = 0; i < 2; i++) {
    const pairs = [];
    for (let p = 0; p < 4; p++) {
      const term = uniqueTerms[(i * 4 + p) % uniqueTerms.length] || `Term ${p + 1}`;
      const desc = sentences[(i * 4 + p) % sentences.length] || `Description`;
      pairs.push({ item: term, match: desc.slice(0, 60) });
    }
    quiz.push({
      type: "matching",
      question: `Match concepts in ${topicName} with their descriptions.`,
      options: [],
      answer: pairs.map((p) => `${p.item}: ${p.match}`).join(" | "),
      explanation: "Each term is paired with its definition.",
      difficulty: "medium",
      pairs,
    });
  }

  // Scenario (2)
  for (let i = 0; i < 2; i++) {
    const s = sentences[(i + 3) % sentences.length] || `Mechanism in ${topicName}.`;
    const term = uniqueTerms[i % uniqueTerms.length] || topicName;
    const correctAns = `The system undergoes changes: ${s.slice(0, 80)}`;
    const distractors = [
      `The process halts entirely.`,
      `Feedback reverses the direction.`,
      `No change occurs.`,
    ];
    quiz.push({
      type: "scenario",
      question: `In a scenario where ${term} changes in ${topicName}, predict the outcome:`,
      options: shuffle([correctAns, ...distractors]),
      answer: correctAns,
      explanation: `Based on the material: ${s}`,
      difficulty: "hard",
    });
  }

  // Ordering (1)
  const seqItems = sentences.slice(0, 4).map(
    (s, idx) => `Step ${idx + 1}: ${s.slice(0, 50)}`
  );
  quiz.push({
    type: "ordering",
    question: `Arrange these ${topicName} processes in correct order.`,
    options: [],
    items: shuffle([...seqItems]),
    correctOrder: seqItems,
    answer: seqItems.join(" → "),
    explanation: "The correct order follows the logical progression.",
    difficulty: "hard",
  });

  return {
    summary:
      sentences.slice(0, 3).join(" ") || `Comprehensive overview of ${topicName}.`,
    flashcards,
    quiz: {
      allQuestions: quiz,
      multipleChoice: quiz.filter(
        (q) =>
          q.type === "multiple_choice" || q.type === "scenario"
      ),
      trueFalse: quiz.filter((q) => q.type === "true_false"),
      fillInTheBlank: quiz.filter((q) => q.type === "fill_blank"),
      identification: quiz.filter((q) => q.type === "identification"),
      matching: quiz.filter((q) => q.type === "matching"),
      ordering: quiz.filter((q) => q.type === "ordering"),
    },
  };
};

// ─── Main Generation Pipeline ───────────────────────────────────────────────

const generateStudyContent = async (notes) => {
  if (!notes || typeof notes !== "string" || notes.trim() === "") {
    const error = new Error("Study notes are required.");
    error.statusCode = 400;
    throw error;
  }

  const strategy = buildGenerationStrategy(notes);
  console.log(
    `🎲 Generation strategy: domain=${strategy.domain}, variation=${strategy.variationId}, styles=${strategy.questionStyles.length} quiz/${strategy.flashcardStyles.length} flashcard`
  );

  const apiKey = process.env.GEMINI_API_KEY;
  if (
    !apiKey ||
    apiKey.trim() === "" ||
    apiKey === "your_gemini_api_key_here"
  ) {
    console.warn(
      "⚠️ GEMINI_API_KEY missing or placeholder. Using intelligent dynamic study pack generator."
    );
    return generateFallbackStudyContent(notes);
  }

  const prompt = buildPrompt(notes, strategy);

  const modelsToTry = [
    "gemini-2.5-flash",
    "gemini-2.0-flash",
    "gemini-1.5-flash",
    "gemini-1.5-pro",
    "gemini-pro",
  ];

  for (const modelName of modelsToTry) {
    try {
      const generationConfig = {};
      if (strategy.temperature) {
        generationConfig.temperature = strategy.temperature;
      }
      generationConfig.maxOutputTokens = 16384;

      const response = await geminiClient.models.generateContent({
        model: modelName,
        contents: prompt,
        config: generationConfig,
      });

      const text =
        response?.text ||
        (response?.candidates?.[0]?.content?.parts || [])
          .map((p) => p.text || "")
          .join("")
          .trim();

      if (text) {
        const parsed = parseGeminiJson(text);

        // Run post-generation validation and deduplication
        const processed = processGeneratedContent(parsed, strategy);

        console.log(
          `✅ Generated: ${processed.quiz.allQuestions.length} quiz questions, ${processed.flashcards.length} flashcards`
        );
        console.log(
          `📊 Quality report:`,
          JSON.stringify(processed.qualityReport, null, 0)
        );

        return processed;
      }
    } catch (error) {
      const isQuotaError =
        error.status === 429 ||
        String(error.message).includes("429") ||
        String(error.message).includes("RESOURCE_EXHAUSTED");
      if (isQuotaError) {
        console.warn(
          `⚠️ Gemini API quota limit (429) for model [${modelName}]. Trying next...`
        );
      } else {
        console.warn(
          `⚠️ Gemini API call failed for model [${modelName}]: ${error.message}. Trying next...`
        );
      }
    }
  }

  console.warn(
    "ℹ️ Gemini API exhausted for all models. Using intelligent dynamic study pack generator."
  );
  return generateFallbackStudyContent(notes);
};

// ─── Save to DB ─────────────────────────────────────────────────────────────

const generateAndSaveStudyPack = async (notes, options = {}) => {
  const studyContent = await generateStudyContent(notes);

  let persisted = { deckId: null, quizId: null, userId: null };
  try {
    persisted = await saveGeneratedStudyPack({
      userId: options.userId,
      deckTitle: options.deckTitle || "Generated Deck",
      summary: studyContent.summary,
      flashcards: studyContent.flashcards,
      allQuestions: studyContent.quiz?.allQuestions || [],
      multipleChoiceQuestions: studyContent.quiz?.multipleChoice || [],
      trueFalseQuestions: studyContent.quiz?.trueFalse || [],
    });
  } catch (dbError) {
    console.error(
      "Failed to persist study pack to PostgreSQL:",
      dbError.message
    );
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
