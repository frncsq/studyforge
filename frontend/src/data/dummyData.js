export const dashboardStats = [
  { label: 'Cards Studied Today', value: '184', change: '+12%' },
  { label: 'Study Streak', value: '12 days', change: '+3%' },
  { label: 'Quiz Accuracy', value: '89%', change: '+5%' },
]

export const recentDecks = [
  {
    id: 1,
    title: 'Biology Fundamentals',
    subject: 'Science',
    description: 'Cell structures, genetics, and key biological systems.',
    flashcards: 48,
    lastStudied: '2 hours ago',
  },
  {
    id: 2,
    title: 'World History Timeline',
    subject: 'History',
    description: 'Key events, empires, and turning points across centuries.',
    flashcards: 32,
    lastStudied: 'Yesterday',
  },
  {
    id: 3,
    title: 'Algebra Essentials',
    subject: 'Mathematics',
    description: 'Equations, functions, and problem-solving strategies.',
    flashcards: 56,
    lastStudied: '3 days ago',
  },
]

export const studyDecks = [
  ...recentDecks,
  {
    id: 4,
    title: 'Spanish Vocabulary',
    subject: 'Languages',
    description: 'Daily-use phrases and essential travel vocabulary.',
    flashcards: 40,
    lastStudied: 'Last week',
  },
  {
    id: 5,
    title: 'AP Chemistry',
    subject: 'Science',
    description: 'Atomic structure and reaction patterns with core formulas.',
    flashcards: 65,
    lastStudied: '5 days ago',
  },
]

export const flashcards = [
  { id: 1, category: 'Biology', question: 'What is the function of mitochondria in a cell?', answer: 'Mitochondria generate most of the cell\'s ATP through cellular respiration, providing energy for cellular activities.' },
  { id: 2, category: 'History', question: 'Why was the Magna Carta historically significant?', answer: 'It limited the authority of the English king and helped establish the idea that rulers are subject to the law.' },
  { id: 3, category: 'Algebra', question: 'What does the slope of a line represent?', answer: 'The slope represents the rate of change between two variables, showing how steep the line is.' },
  { id: 4, category: 'Biology', question: 'What is the role of ribosomes in protein synthesis?', answer: 'Ribosomes read mRNA codons and assemble amino acids delivered by tRNA during translation.' },
  { id: 5, category: 'Chemistry', question: 'What is the molecular geometry of water (H2O)?', answer: 'Bent / V-shaped (~104.5°) due to sp3 hybridization with two lone pairs on oxygen.' },
  { id: 6, category: 'Physics', question: 'What is Newton\'s Second Law of Motion?', answer: 'Force equals mass times acceleration (F = ma); net force on an object produces proportional acceleration.' },
  { id: 7, category: 'Biology', question: 'How does hemoglobin exhibit positive cooperativity?', answer: 'Binding of one O2 molecule increases affinity for subsequent O2 molecules, producing a sigmoidal binding curve.' },
  { id: 8, category: 'Chemistry', question: 'What distinguishes an exothermic from an endothermic reaction?', answer: 'Exothermic releases heat (ΔH < 0); endothermic absorbs heat (ΔH > 0).' },
  { id: 9, category: 'Biology', question: 'What is the function of the Golgi apparatus?', answer: 'It modifies, sorts, and packages proteins and lipids for secretion or delivery to other organelles.' },
  { id: 10, category: 'Computer Science', question: 'What is the time complexity of searching a balanced BST?', answer: 'O(log n) — the tree halves the search space at each comparison step.' },
  { id: 11, category: 'Biology', question: 'What phase of mitosis separates sister chromatids?', answer: 'Anaphase — cohesin cleavage allows kinetochore microtubules to pull chromatids to opposite poles.' },
  { id: 12, category: 'Chemistry', question: 'What is Le Chatelier\'s Principle?', answer: 'If stress is applied to a system at equilibrium, the system shifts to counteract the stress and restore balance.' },
  { id: 13, category: 'Biology', question: 'What is the central dogma of molecular biology?', answer: 'DNA → RNA → Protein: genetic information flows from DNA through transcription to RNA, then translation to protein.' },
  { id: 14, category: 'Physics', question: 'What is the relationship between wavelength and frequency?', answer: 'They are inversely proportional: c = λν, where c is the speed of light.' },
  { id: 15, category: 'Biology', question: 'How do tight junctions function in epithelial tissue?', answer: 'They seal intercellular space to prevent paracellular solute and fluid transport between cells.' },
  { id: 16, category: 'Chemistry', question: 'What is the difference between ionic and covalent bonds?', answer: 'Ionic bonds involve electron transfer between atoms; covalent bonds involve electron sharing.' },
  { id: 17, category: 'Biology', question: 'What is feedback inhibition in metabolic pathways?', answer: 'End-product accumulation inhibits an early enzyme in the pathway, preventing overproduction.' },
  { id: 18, category: 'History', question: 'What were the main causes of World War I?', answer: 'Militarism, alliances, imperialism, and nationalism (MAIN), triggered by the assassination of Archduke Franz Ferdinand.' },
  { id: 19, category: 'Biology', question: 'What is the function of telomeres?', answer: 'Repetitive non-coding DNA sequences that protect chromosome ends from degradation during replication.' },
  { id: 20, category: 'Chemistry', question: 'What determines whether a reaction is spontaneous?', answer: 'Negative Gibbs free energy change (ΔG < 0) indicates a spontaneous reaction.' },
  { id: 21, category: 'Biology', question: 'How does competitive enzyme inhibition work?', answer: 'Inhibitor binds the active site, competing with substrate; can be overcome by high substrate concentration.' },
  { id: 22, category: 'Physics', question: 'What is the law of conservation of energy?', answer: 'Energy cannot be created or destroyed, only transformed from one form to another.' },
  { id: 23, category: 'Biology', question: 'What role do chaperone proteins play?', answer: 'They assist in proper protein folding and prevent aggregation, especially under cellular stress conditions.' },
  { id: 24, category: 'Chemistry', question: 'What is the difference between SN1 and SN2 reactions?', answer: 'SN1 is a two-step unimolecular process; SN2 is a one-step bimolecular concerted mechanism with inversion.' },
  { id: 25, category: 'Biology', question: 'How does oxidative phosphorylation produce ATP?', answer: 'Electron transport chain creates a proton gradient; protons flow through ATP synthase to generate ATP.' },
  { id: 26, category: 'History', question: 'What was the significance of the Renaissance?', answer: 'A cultural rebirth (14th-17th century) emphasizing humanism, art, science, and classical learning from Greco-Roman antiquity.' },
  { id: 27, category: 'Biology', question: 'What is the role of microRNAs (miRNAs)?', answer: 'Small non-coding RNAs that regulate gene expression post-transcriptionally by targeting mRNAs for degradation or translation block.' },
  { id: 28, category: 'Chemistry', question: 'What is hydrogen bonding and why is it important in water?', answer: 'An intermolecular force between H bonded to an electronegative atom (O, N, F) and a lone pair on another; gives water high boiling point and surface tension.' },
  { id: 29, category: 'Biology', question: 'What distinguishes active transport from facilitated diffusion?', answer: 'Active transport requires ATP to move solutes against concentration gradients; facilitated diffusion is passive and moves down the gradient.' },
  { id: 30, category: 'Genetics', question: 'What is pleiotropy?', answer: 'When a single gene influences multiple, seemingly unrelated phenotypic traits.' },
]

export const quizQuestions = [
  {
    id: 1,
    question: 'Which organelle is responsible for protein synthesis?',
    choices: ['Nucleus', 'Ribosome', 'Golgi body', 'Lysosome'],
    answer: 'Ribosome',
  },
  {
    id: 2,
    question: 'What is the capital of France?',
    choices: ['Berlin', 'Paris', 'Madrid', 'Rome'],
    answer: 'Paris',
  },
  {
    id: 3,
    question: 'Solve: 3x + 6 = 18',
    choices: ['x = 2', 'x = 3', 'x = 4', 'x = 5'],
    answer: 'x = 4',
  },
]

export const profileData = {
  name: 'Ava Thompson',
  email: 'ava.thompson@example.com',
  level: 'Advanced Learner',
  focus: 'STEM and exam prep',
  joined: 'May 2024',
}
