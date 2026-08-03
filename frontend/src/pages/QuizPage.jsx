import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Clock3, Trophy, BrainCircuit, CheckCircle2, XCircle, Zap, ShieldAlert } from 'lucide-react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import Button from '../components/common/Button'
import ResultModal from '../components/ui/ResultModal'
import LoadingSpinner from '../components/common/LoadingSpinner'
import Card from '../components/common/Card'
import api from '../services/api'
import toast from 'react-hot-toast'
import { quizQuestions as defaultQuizBank } from '../data/quizQuestions'

export default function QuizPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const deckId = searchParams.get('deckId')

  const [decks, setDecks] = useState([])
  const [selectedDeck, setSelectedDeck] = useState(null)

  // Quiz configuration states
  const [selectedItemCount, setSelectedItemCount] = useState(10) // 5, 10, 15, 20
  const [difficultyMode, setDifficultyMode] = useState('hard') // 'standard' | 'hard'

  const [fullPool, setFullPool] = useState([])
  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // Timer state (seconds)
  const [timeLeft, setTimeLeft] = useState(180)

  // Helper to shuffle choices
  const prepareQuestions = (rawQuestions, count, mode) => {
    let pool = [...rawQuestions]

    // If pool is smaller than target count, pad with default quiz bank
    if (pool.length < count) {
      const needed = count - pool.length
      const extra = defaultQuizBank.slice(0, needed).map((q) => ({
        id: `extra-${q.id}`,
        question: q.question,
        choices: q.choices,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation || '',
        type: 'multipleChoice',
      }))
      pool = [...pool, ...extra]
    }

    // Take required item count
    const sliced = pool.slice(0, count)

    // Shuffle options for each question
    return sliced.map((q) => {
      const choices = [...(q.choices || [])]
      // Fisher-Yates shuffle
      for (let i = choices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
          ;[choices[i], choices[j]] = [choices[j], choices[i]]
      }
      return {
        ...q,
        choices,
      }
    })
  }

  // Load Decks & Selected Deck Questions
  useEffect(() => {
    async function loadQuizData() {
      setIsLoading(true)
      try {
        const response = await api.get('/decks')
        if (response.data.success) {
          const fetchedDecks = response.data.decks || []
          setDecks(fetchedDecks)

          let targetDeckId = deckId ? Number(deckId) : fetchedDecks[0]?.id

          if (targetDeckId) {
            const detailResponse = await api.get(`/decks/${targetDeckId}`)
            if (detailResponse.data.success) {
              const deckData = detailResponse.data.deck
              setSelectedDeck(deckData)

              const mcqs = (deckData.quiz?.multipleChoice || []).map((q) => ({
                id: q.id || Math.random(),
                question: q.question,
                choices: q.options || [],
                correctAnswer: q.answer,
                explanation: q.explanation,
                type: 'multipleChoice',
              }))

              const tfs = (deckData.quiz?.trueFalse || []).map((q) => ({
                id: q.id || Math.random(),
                question: `True or False: ${q.question}`,
                choices: ['True', 'False'],
                correctAnswer: q.answer ? 'True' : 'False',
                explanation: '',
                type: 'trueFalse',
              }))

              const combined = [...mcqs, ...tfs]
              const finalPool = combined.length > 0 ? combined : defaultQuizBank
              setFullPool(finalPool)

              const prepared = prepareQuestions(finalPool, selectedItemCount, difficultyMode)
              setQuestions(prepared)

              // Set timer based on difficulty (Standard: 30s/q, Hard: 18s/q)
              const timePerQuestion = difficultyMode === 'hard' ? 18 : 30
              setTimeLeft(selectedItemCount * timePerQuestion)
            }
          } else {
            // Fallback default quiz bank if no decks exist
            setFullPool(defaultQuizBank)
            const prepared = prepareQuestions(defaultQuizBank, selectedItemCount, difficultyMode)
            setQuestions(prepared)
            const timePerQuestion = difficultyMode === 'hard' ? 18 : 30
            setTimeLeft(selectedItemCount * timePerQuestion)
          }
        }
      } catch (error) {
        console.error('Failed to load quiz data:', error)
        toast.error('Using default high-difficulty question bank.')
        setFullPool(defaultQuizBank)
        const prepared = prepareQuestions(defaultQuizBank, selectedItemCount, difficultyMode)
        setQuestions(prepared)
        const timePerQuestion = difficultyMode === 'hard' ? 18 : 30
        setTimeLeft(selectedItemCount * timePerQuestion)
      } finally {
        setIsLoading(false)
      }
    }

    loadQuizData()
  }, [deckId])

  // Handle item count or difficulty change
  const handleItemCountChange = (count) => {
    setSelectedItemCount(count)
    setCurrentIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setShowResult(false)

    const prepared = prepareQuestions(fullPool, count, difficultyMode)
    setQuestions(prepared)
    const timePerQuestion = difficultyMode === 'hard' ? 18 : 30
    setTimeLeft(count * timePerQuestion)
    toast.success(`Quiz updated to ${count} questions!`)
  }

  const handleDifficultyChange = (mode) => {
    setDifficultyMode(mode)
    setCurrentIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setShowResult(false)

    const prepared = prepareQuestions(fullPool, selectedItemCount, mode)
    setQuestions(prepared)
    const timePerQuestion = mode === 'hard' ? 18 : 30
    setTimeLeft(selectedItemCount * timePerQuestion)
    toast.success(`Difficulty set to ${mode.toUpperCase()} mode!`)
  }

  // Timer countdown effect
  useEffect(() => {
    if (questions.length === 0 || showResult) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          setShowResult(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [questions, showResult])

  const handleSelectDeckChange = (e) => {
    const newId = e.target.value
    if (!newId) return
    navigate(`/quiz?deckId=${newId}`)
  }

  const currentQuestion = questions[currentIndex]
  const progress = questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0
  const scoreLabel = useMemo(() => `${score}/${questions.length}`, [score, questions.length])

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  const handleAnswerSelect = (choice) => {
    if (selectedAnswer !== null) return // Answered already
    setSelectedAnswer(choice)

    if (choice.trim().toLowerCase() === String(currentQuestion.correctAnswer).trim().toLowerCase()) {
      setScore((prev) => prev + 1)
      toast.success('Correct answer!', { duration: 1500 })
    } else {
      toast.error(`Incorrect. Answer is: ${currentQuestion.correctAnswer}`, { duration: 2000 })
    }
  }

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1)
      setSelectedAnswer(null)
    } else {
      setShowResult(true)
    }
  }

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1)
      setSelectedAnswer(null)
    }
  }

  const handleRetry = () => {
    setCurrentIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    const prepared = prepareQuestions(fullPool, selectedItemCount, difficultyMode)
    setQuestions(prepared)
    const timePerQuestion = difficultyMode === 'hard' ? 18 : 30
    setTimeLeft(selectedItemCount * timePerQuestion)
    setShowResult(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-auto max-w-[780px] p-4 sm:p-0 space-y-4"
    >
      {/* Header Card */}
      <div className="rounded-[14px] border border-slate-200/80 bg-white p-4 sm:p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
        <div className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-[24px] sm:text-[26px] font-bold tracking-tight text-slate-800 leading-tight">
              {selectedDeck ? selectedDeck.title : 'Quiz Checkpoint'}
            </h1>

            {/* Compact Right Badges */}
            <div className="flex items-center gap-2 text-[13px]">
              <div className="inline-flex h-[32px] items-center gap-1.5 rounded-[8px] border border-slate-200/80 bg-slate-50 px-2.5 font-medium text-slate-600">
                <span className="text-slate-400">Q:</span>
                <span className="font-semibold text-slate-800">{questions.length > 0 ? currentIndex + 1 : 0}/{questions.length}</span>
              </div>

              <div className={`inline-flex h-[32px] items-center gap-1.5 rounded-[8px] border px-2.5 font-medium ${timeLeft < 30 ? 'border-rose-200 bg-rose-50 text-rose-700 animate-pulse' : 'border-slate-200/80 bg-slate-50 text-slate-700'
                }`}>
                <Clock3 size={14} className={timeLeft < 30 ? 'text-rose-600' : 'text-indigo-600'} />
                <span>{formatTimer(timeLeft)}</span>
              </div>

              <div className="inline-flex h-[32px] items-center gap-1.5 rounded-[8px] border border-indigo-100 bg-indigo-50/60 px-2.5 font-semibold text-indigo-700">
                <Trophy size={14} className="text-indigo-600" />
                <span>{scoreLabel}</span>
              </div>
            </div>
          </div>

          {/* Interactive Toolbar: Deck Selector + Item Count Selector (5, 10, 15, 20) + Difficulty Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
            <div className="flex flex-wrap items-center gap-2">
              {/* Deck Selector */}
              {decks.length > 0 && (
                <select
                  value={selectedDeck?.id || ''}
                  onChange={handleSelectDeckChange}
                  className="h-[34px] rounded-[8px] border border-slate-200 bg-slate-50/80 px-2.5 text-[13px] font-medium text-slate-700 outline-none transition-all duration-200 hover:bg-slate-100 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 cursor-pointer max-w-[170px] sm:max-w-[200px] truncate"
                >
                  {decks.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.title}
                    </option>
                  ))}
                </select>
              )}

              {/* Item Count Selection Pills (5, 10, 15, 20) */}
              <div className="flex items-center gap-1 rounded-[8px] border border-slate-200/80 bg-slate-100/70 p-0.5">
                <span className="px-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Items:</span>
                {[5, 10, 15, 20].map((count) => (
                  <button
                    key={count}
                    onClick={() => handleItemCountChange(count)}
                    className={`h-[26px] px-2.5 text-[12px] font-bold rounded-[6px] transition-all duration-200 ${selectedItemCount === count
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                      }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty Toggle */}
            <div className="flex items-center gap-1 rounded-[8px] border border-slate-200/80 bg-slate-100/70 p-0.5">
              <button
                onClick={() => handleDifficultyChange('standard')}
                className={`flex h-[26px] items-center gap-1 px-2.5 text-[12px] font-semibold rounded-[6px] transition-all duration-200 ${difficultyMode === 'standard'
                  ? 'bg-white text-slate-800 shadow-xs border border-slate-200'
                  : 'text-slate-500 hover:text-slate-800'
                  }`}
              >
                <Zap size={12} className="text-amber-500" />
                Standard
              </button>
              <button
                onClick={() => handleDifficultyChange('hard')}
                className={`flex h-[26px] items-center gap-1 px-2.5 text-[12px] font-semibold rounded-[6px] transition-all duration-200 ${difficultyMode === 'hard'
                  ? 'bg-gradient-to-r from-rose-600 to-indigo-600 text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
                  }`}
              >
                <ShieldAlert size={12} className="text-rose-200" />
                Hard
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-1">
            <div className="mb-1 flex items-center justify-between text-[12px] font-medium text-slate-500">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-[6px] w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full transition-all duration-200 ${difficultyMode === 'hard' ? 'bg-gradient-to-r from-indigo-600 to-rose-600' : 'bg-indigo-600'
                  }`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Question Section */}
      {isLoading ? (
        <Card className="rounded-[12px] py-14 text-center border border-slate-200/80 shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
          <LoadingSpinner size="lg" />
          <p className="mt-3 text-[13px] text-slate-500">Loading quiz questions from database...</p>
        </Card>
      ) : questions.length > 0 && currentQuestion ? (
        <div className="rounded-[12px] border border-slate-200/80 bg-white p-4 sm:p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
          <div className="mb-4 flex items-start justify-between gap-3">
            <h2 className="text-[19px] sm:text-[21px] font-semibold leading-snug text-slate-800">
              {currentQuestion.question}
            </h2>
            {difficultyMode === 'hard' && (
              <span className="shrink-0 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-rose-700">
                Hard
              </span>
            )}
          </div>

          {/* Answer Choices Container - Compact Max Width */}
          <div className="flex flex-col gap-2 max-w-[660px]">
            {currentQuestion.choices.map((choice, index) => {
              const isSelected = selectedAnswer === choice
              const isCorrect = choice.trim().toLowerCase() === String(currentQuestion.correctAnswer).trim().toLowerCase()
              const showCorrect = selectedAnswer !== null && isCorrect
              const showWrong = selectedAnswer === choice && !isCorrect

              // Clean markdown headers if present in data
              const displayChoice = choice.replace(/^#+\s*/g, '').replace(/#+\s*/g, ' ').trim()

              return (
                <button
                  key={`${currentIndex}-${choice}-${index}`}
                  onClick={() => handleAnswerSelect(choice)}
                  disabled={selectedAnswer !== null}
                  className={`group flex min-h-[44px] w-full items-center justify-between rounded-[10px] border px-3.5 py-2.5 text-left text-[14px] font-medium transition-all duration-200 ${showCorrect
                    ? 'border-emerald-500 bg-emerald-50/80 text-emerald-900 font-semibold shadow-xs'
                    : showWrong
                      ? 'border-rose-500 bg-rose-50/80 text-rose-900 font-semibold shadow-xs'
                      : isSelected
                        ? 'border-indigo-600 bg-indigo-50/70 text-indigo-900 font-semibold shadow-xs'
                        : 'border-[#E5E7EB] bg-white text-slate-700 hover:-translate-y-[1px] hover:border-indigo-300 hover:bg-slate-50/70 hover:text-slate-900 hover:shadow-xs'
                    }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[12px] font-semibold transition-colors duration-200 ${showCorrect
                        ? 'bg-emerald-600 text-white'
                        : showWrong
                          ? 'bg-rose-600 text-white'
                          : isSelected
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-100 text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-700'
                        }`}
                    >
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="leading-snug">{displayChoice}</span>
                  </div>
                  {showCorrect && <CheckCircle2 size={16} className="shrink-0 text-emerald-600 ml-2" />}
                  {showWrong && <XCircle size={16} className="shrink-0 text-rose-600 ml-2" />}
                </button>
              )
            })}
          </div>

          {/* Optional Explanation */}
          {selectedAnswer !== null && currentQuestion.explanation && (
            <div className="mt-3.5 max-w-[660px] rounded-[10px] border border-indigo-100 bg-indigo-50/60 p-3 text-[13px] leading-relaxed text-indigo-900">
              <span className="font-semibold text-indigo-950">Explanation:</span> {currentQuestion.explanation}
            </div>
          )}

          {/* Footer Action Buttons */}
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="inline-flex h-[38px] items-center justify-center gap-1.5 rounded-[8px] border border-slate-200 bg-white px-3.5 text-[13px] font-medium text-slate-700 transition-all duration-200 hover:-translate-y-[1px] hover:border-slate-300 hover:bg-slate-50 active:translate-y-0 disabled:pointer-events-none disabled:opacity-40"
            >
              <ArrowLeft size={15} />
              <span>Previous</span>
            </button>

            <button
              onClick={handleNext}
              className="inline-flex h-[38px] items-center justify-center gap-1.5 rounded-[8px] bg-indigo-600 px-4.5 text-[13px] font-medium text-white shadow-xs transition-all duration-200 hover:-translate-y-[1px] hover:bg-indigo-500 active:translate-y-0"
            >
              <span>{currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      ) : (
        <Card className="rounded-[12px] p-10 text-center border border-slate-200/80 shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
          <BrainCircuit className="mx-auto h-10 w-10 text-indigo-500" />
          <h3 className="mt-3 text-lg font-bold text-slate-800">No Quiz Questions Found</h3>
          <p className="mt-1 text-[13px] text-slate-500">This deck does not have a quiz generated yet.</p>
          <Button onClick={() => navigate('/decks?tab=create')} className="mt-4 h-[42px] rounded-[10px] inline-flex items-center gap-2 text-sm font-medium">
            Generate Quiz with AI
          </Button>
        </Card>
      )}

      <ResultModal
        isOpen={showResult}
        score={score}
        total={questions.length}
        onClose={() => setShowResult(false)}
        onRetry={handleRetry}
      />
    </motion.div>
  )
}
