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
  {
    id: 1,
    category: 'Biology',
    question: 'What is the function of mitochondria in a cell?',
    answer: 'Mitochondria generate most of the cell’s ATP through cellular respiration, providing energy for cellular activities.',
  },
  {
    id: 2,
    category: 'History',
    question: 'Why was the Magna Carta historically significant?',
    answer: 'It limited the authority of the English king and helped establish the idea that rulers are subject to the law.',
  },
  {
    id: 3,
    category: 'Algebra',
    question: 'What does the slope of a line represent?',
    answer: 'The slope represents the rate of change between two variables, showing how steep the line is.',
  },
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
