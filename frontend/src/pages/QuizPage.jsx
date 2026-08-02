import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Clock3, Trophy, BrainCircuit } from 'lucide-react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import Button from '../components/common/Button'
import ResultModal from '../components/ui/ResultModal'
import LoadingSpinner from '../components/common/LoadingSpinner'
import Card from '../components/common/Card'
import api from '../services/api'
import toast from 'react-hot-toast'

export default function QuizPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const deckId = searchParams.get('deckId')

  const [decks, setDecks] = useState([])
  const [selectedDeck, setSelectedDeck] = useState(null)
  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // Timer state (seconds)
  const [timeLeft, setTimeLeft] = useState(180)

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
                id: q.id,
                question: q.question,
                choices: q.options || [],
                correctAnswer: q.answer,
                explanation: q.explanation,
                type: 'multipleChoice',
              }))

              const tfs = (deckData.quiz?.trueFalse || []).map((q) => ({
                id: q.id,
                question: `True or False: ${q.question}`,
                choices: ['True', 'False'],
                correctAnswer: q.answer ? 'True' : 'False',
                explanation: '',
                type: 'trueFalse',
              }))

              const combined = [...mcqs, ...tfs]
              setQuestions(combined)
            }
          }
        }
      } catch (error) {
        console.error('Failed to load quiz data:', error)
        toast.error('Failed to load quiz questions.')
      } finally {
        setIsLoading(false)
      }
    }

    loadQuizData()
  }, [deckId])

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
    setTimeLeft(180)
    setShowResult(false)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.04)] sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Quiz Mode</p>
            <h1 className="mt-1 text-3xl font-bold text-slate-800">{selectedDeck ? selectedDeck.title : 'Quiz Checkpoint'}</h1>
          </div>

          <div className="flex items-center gap-3">
            {decks.length > 0 && (
              <select
                value={selectedDeck?.id || ''}
                onChange={handleSelectDeckChange}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 outline-none focus:border-indigo-500"
              >
                {decks.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.title}
                  </option>
                ))}
              </select>
            )}
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600">
              <Clock3 size={15} /> {formatTimer(timeLeft)}
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700">
              <Trophy size={15} /> {scoreLabel}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between text-sm text-slate-500">
            <span>Question {questions.length > 0 ? currentIndex + 1 : 0} of {questions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
            <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      {isLoading ? (
        <Card className="py-20 text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-3 text-sm text-slate-500">Loading quiz questions from database...</p>
        </Card>
      ) : questions.length > 0 && currentQuestion ? (
        <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.04)] sm:p-8">
          <h2 className="text-2xl font-bold leading-relaxed text-slate-800">{currentQuestion.question}</h2>

          <div className="mt-6 grid gap-3">
            {currentQuestion.choices.map((choice) => {
              const isSelected = selectedAnswer === choice
              const isCorrect = choice.trim().toLowerCase() === String(currentQuestion.correctAnswer).trim().toLowerCase()
              const showCorrect = selectedAnswer !== null && isCorrect
              const showWrong = selectedAnswer === choice && !isCorrect

              return (
                <button
                  key={choice}
                  onClick={() => handleAnswerSelect(choice)}
                  disabled={selectedAnswer !== null}
                  className={`rounded-[22px] border px-5 py-4 text-left text-base font-medium transition ${
                    showCorrect
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-700 font-semibold'
                      : showWrong
                        ? 'border-rose-400 bg-rose-50 text-rose-700 font-semibold'
                        : isSelected
                          ? 'border-indigo-400 bg-indigo-50 text-indigo-700'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-200 hover:bg-indigo-50'
                  }`}
                >
                  {choice}
                </button>
              )
            })}
          </div>

          {selectedAnswer !== null && currentQuestion.explanation && (
            <div className="mt-4 rounded-2xl bg-indigo-50/70 p-4 text-sm text-indigo-800 border border-indigo-100">
              <span className="font-semibold">Explanation:</span> {currentQuestion.explanation}
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
            <Button
              variant="secondary"
              className="rounded-full px-5 py-3"
              onClick={handlePrevious}
              disabled={currentIndex === 0}
            >
              <ArrowLeft size={16} className="mr-2" /> Previous
            </Button>

            <Button className="rounded-full px-6 py-3" onClick={handleNext}>
              {currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next'} <ArrowRight size={16} className="ml-2" />
            </Button>
          </div>
        </div>
      ) : (
        <Card className="p-12 text-center">
          <BrainCircuit className="mx-auto h-12 w-12 text-indigo-400" />
          <h3 className="mt-3 text-lg font-bold text-slate-800">No Quiz Questions Found</h3>
          <p className="mt-1 text-sm text-slate-500">This deck does not have a quiz generated yet.</p>
          <Button onClick={() => navigate('/decks?tab=create')} className="mt-5 inline-flex items-center gap-2">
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
