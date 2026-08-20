import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Clock3, Trophy, CheckCircle2, XCircle, ArrowUp, ArrowDown } from 'lucide-react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import ResultModal from '../components/ui/ResultModal'
import LoadingSpinner from '../components/common/LoadingSpinner'
import api from '../services/api'
import toast from 'react-hot-toast'
import { quizQuestions as defaultQuizBank } from '../data/quizQuestions'

export default function QuizPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const deckId = searchParams.get('deckId')

  const [decks, setDecks] = useState([])
  const [selectedDeck, setSelectedDeck] = useState(null)
  const [selectedItemCount, setSelectedItemCount] = useState(10)
  const [difficultyMode, setDifficultyMode] = useState('hard')

  const [fullPool, setFullPool] = useState([])
  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const [textInputVal, setTextInputVal] = useState('')
  const [orderingList, setOrderingList] = useState([])
  const [matchingSelections, setMatchingSelections] = useState({})

  const [timeLeft, setTimeLeft] = useState(180)

  const prepareQuestions = (rawQuestions, count) => {
    let pool = [...rawQuestions]
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]]
    }
    if (pool.length < count) {
      const needed = count - pool.length
      const extra = defaultQuizBank.slice(0, needed).map((q) => ({
        id: `extra-${q.id}`,
        question: q.question,
        choices: q.choices,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation || '',
        type: 'multiple_choice',
      }))
      pool = [...pool, ...extra]
    }
    return pool.slice(0, count).map((q) => {
      const choices = [...(q.choices || [])]
      for (let i = choices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [choices[i], choices[j]] = [choices[j], choices[i]]
      }
      return { ...q, choices }
    })
  }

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

              let combined = []
              if (Array.isArray(deckData.quiz?.allQuestions) && deckData.quiz.allQuestions.length > 0) {
                combined = deckData.quiz.allQuestions.map((q) => ({
                  id: q.id || Math.random(),
                  question: q.question,
                  choices: Array.isArray(q.options) ? q.options : [],
                  correctAnswer: q.answer,
                  explanation: q.explanation || '',
                  type: String(q.type || 'multiple_choice').toLowerCase(),
                  pairs: Array.isArray(q.pairs) ? q.pairs : [],
                  items: Array.isArray(q.items) ? q.items : [],
                  correctOrder: Array.isArray(q.correctOrder) ? q.correctOrder : [],
                }))
              } else {
                const mcqs = (deckData.quiz?.multipleChoice || []).map((q) => ({
                  id: q.id || Math.random(),
                  question: q.question,
                  choices: q.options || [],
                  correctAnswer: q.answer,
                  explanation: q.explanation,
                  type: 'multiple_choice',
                }))
                const tfs = (deckData.quiz?.trueFalse || []).map((q) => ({
                  id: q.id || Math.random(),
                  question: q.question,
                  choices: ['True', 'False'],
                  correctAnswer: q.answer ? 'True' : 'False',
                  explanation: '',
                  type: 'true_false',
                }))
                combined = [...mcqs, ...tfs]
              }

              const finalPool = combined.length > 0 ? combined : defaultQuizBank
              setFullPool(finalPool)
              setQuestions(prepareQuestions(finalPool, selectedItemCount))
              const timePerQuestion = difficultyMode === 'hard' ? 18 : 30
              setTimeLeft(selectedItemCount * timePerQuestion)
            }
          } else {
            setFullPool(defaultQuizBank)
            setQuestions(prepareQuestions(defaultQuizBank, selectedItemCount))
            const timePerQuestion = difficultyMode === 'hard' ? 18 : 30
            setTimeLeft(selectedItemCount * timePerQuestion)
          }
        }
      } catch (error) {
        console.error('Failed to load quiz data:', error)
        toast.error('Using default question bank.')
        setFullPool(defaultQuizBank)
        setQuestions(prepareQuestions(defaultQuizBank, selectedItemCount))
        const timePerQuestion = difficultyMode === 'hard' ? 18 : 30
        setTimeLeft(selectedItemCount * timePerQuestion)
      } finally {
        setIsLoading(false)
      }
    }
    loadQuizData()
  }, [deckId])

  const currentQuestion = questions[currentIndex]

  useEffect(() => {
    if (!currentQuestion) return
    setSelectedAnswer(null)
    setTextInputVal('')
    setMatchingSelections({})

    if (currentQuestion.type === 'ordering' && currentQuestion.items) {
      setOrderingList([...currentQuestion.items])
    } else if (currentQuestion.type === 'ordering' && currentQuestion.choices) {
      setOrderingList([...currentQuestion.choices])
    }
  }, [currentIndex, currentQuestion?.id])

  // Timer
  useEffect(() => {
    if (difficultyMode !== 'hard' || showResult || isLoading) return
    if (timeLeft <= 0) {
      setShowResult(true)
      return
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000)
    return () => clearInterval(timer)
  }, [difficultyMode, showResult, isLoading, timeLeft])

  const handleSelectDeckChange = (e) => {
    const newId = e.target.value
    if (!newId) return
    navigate(`/quiz?deckId=${newId}`)
  }

  const handleAnswerSelect = (answer) => {
    if (selectedAnswer !== null) return
    setSelectedAnswer(answer)
    if (answer === currentQuestion.correctAnswer) {
      setScore((s) => s + 1)
    }
  }

  const handleTextSubmit = () => {
    if (selectedAnswer !== null) return
    const userAns = textInputVal.trim()
    const correct = String(currentQuestion.correctAnswer || '').trim()
    const isCorrect = userAns.toLowerCase() === correct.toLowerCase()
    setSelectedAnswer(isCorrect ? correct : userAns)
    if (isCorrect) setScore((s) => s + 1)
  }

  const handleMatchingSubmit = () => {
    if (selectedAnswer !== null) return
    const isCorrect = Object.entries(matchingSelections).every(
      ([idx, val]) => val === currentQuestion.pairs?.[Number(idx)]?.match
    )
    setSelectedAnswer(isCorrect ? 'correct' : 'incorrect')
    if (isCorrect) setScore((s) => s + 1)
  }

  const moveOrderingItem = (from, to) => {
    if (to < 0 || to >= orderingList.length) return
    const newList = [...orderingList]
    const [item] = newList.splice(from, 1)
    newList.splice(to, 0, item)
    setOrderingList(newList)
  }

  const submitOrdering = () => {
    if (selectedAnswer !== null) return
    const correct = currentQuestion.correctOrder || currentQuestion.choices || []
    const isCorrect = orderingList.every((item, i) => item === correct[i])
    setSelectedAnswer(isCorrect ? 'correct' : 'incorrect')
    if (isCorrect) setScore((s) => s + 1)
  }

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1)
    } else {
      setShowResult(true)
    }
  }

  const restartQuiz = () => {
    setQuestions(prepareQuestions(fullPool, selectedItemCount))
    setCurrentIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setShowResult(false)
    setTextInputVal('')
    const timePerQuestion = difficultyMode === 'hard' ? 18 : 30
    setTimeLeft(selectedItemCount * timePerQuestion)
  }

  const formatTime = (s) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  const totalMC = questions.filter((q) => q.type === 'multiple_choice' || q.type === 'scenario').length
  const totalTF = questions.filter((q) => q.type === 'true_false').length
  const totalFB = questions.filter((q) => q.type === 'fill_blank').length
  const totalID = questions.filter((q) => q.type === 'identification').length
  const totalMatch = questions.filter((q) => q.type === 'matching').length
  const totalOrder = questions.filter((q) => q.type === 'ordering').length

  const typeBadge = (type) => {
    const styles = {
      multiple_choice: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
      scenario: 'bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400',
      true_false: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400',
      fill_blank: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400',
      identification: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400',
      matching: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-900/20 dark:text-cyan-400',
      ordering: 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400',
    }
    const labels = {
      multiple_choice: 'MC',
      scenario: 'Scenario',
      true_false: 'T/F',
      fill_blank: 'Fill',
      identification: 'ID',
      matching: 'Match',
      ordering: 'Order',
    }
    return (
      <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${styles[type] || styles.multiple_choice}`}>
        {labels[type] || type}
      </span>
    )
  }

  const progress = questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-auto max-w-2xl space-y-4"
    >
      {/* Header */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">Quiz</p>
            <h1 className="mt-0.5 text-base font-semibold text-slate-800 dark:text-slate-100">{selectedDeck ? selectedDeck.title : 'Quiz'}</h1>
          </div>
          <div className="flex items-center gap-2">
            {decks.length > 0 && (
              <select
                value={selectedDeck?.id || ''}
                onChange={handleSelectDeckChange}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 outline-none focus:border-brand-500 cursor-pointer dark:border-slate-600 dark:bg-slate-700 dark:text-slate-300"
              >
                {decks.map((d) => (
                  <option key={d.id} value={d.id}>{d.title}</option>
                ))}
              </select>
            )}
            {difficultyMode === 'hard' && !showResult && (
              <span className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium ${
                timeLeft < 30 ? 'bg-rose-50 text-rose-600 animate-pulse dark:bg-rose-900/20 dark:text-rose-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
              }`}>
                <Clock3 size={12} /> {formatTime(timeLeft)}
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 dark:bg-slate-700 dark:text-slate-300">
              <Trophy size={12} /> {score}/{questions.length}
            </span>
          </div>
        </div>

        {/* Config row */}
        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-700">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500">Count:</span>
            {[5, 10, 15, 20].map((n) => (
              <button
                key={n}
                onClick={() => {
                  setSelectedItemCount(n)
                  setQuestions(prepareQuestions(fullPool, n))
                  setCurrentIndex(0)
                  setSelectedAnswer(null)
                  setScore(0)
                  const tpq = difficultyMode === 'hard' ? 18 : 30
                  setTimeLeft(n * tpq)
                }}
                className={`rounded px-2 py-0.5 text-[11px] font-medium transition ${
                  selectedItemCount === n ? 'bg-brand-600 text-white' : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500">Mode:</span>
            <button
              onClick={() => {
                setDifficultyMode((m) => m === 'hard' ? 'standard' : 'hard')
              }}
              className={`rounded px-2 py-0.5 text-[11px] font-medium transition ${
                difficultyMode === 'hard' ? 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
              }`}
            >
              {difficultyMode === 'hard' ? 'Hard' : 'Standard'}
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-3">
          <div className="h-1 w-full rounded-full bg-slate-100 dark:bg-slate-700">
            <div className="h-full rounded-full bg-brand-600 transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Type breakdown */}
        <div className="mt-2 flex flex-wrap gap-1.5">
          {totalMC > 0 && <span className="text-[10px] text-slate-400 dark:text-slate-500">MC: {totalMC}</span>}
          {totalTF > 0 && <span className="text-[10px] text-slate-400 dark:text-slate-500">T/F: {totalTF}</span>}
          {totalFB > 0 && <span className="text-[10px] text-slate-400 dark:text-slate-500">Fill: {totalFB}</span>}
          {totalID > 0 && <span className="text-[10px] text-slate-400 dark:text-slate-500">ID: {totalID}</span>}
          {totalMatch > 0 && <span className="text-[10px] text-slate-400 dark:text-slate-500">Match: {totalMatch}</span>}
          {totalOrder > 0 && <span className="text-[10px] text-slate-400 dark:text-slate-500">Order: {totalOrder}</span>}
        </div>
      </div>

      {/* Question Card */}
      {isLoading ? (
        <div className="rounded-xl border border-slate-200 bg-white py-16 text-center dark:border-slate-700 dark:bg-slate-800">
          <LoadingSpinner size="md" />
          <p className="mt-3 text-sm text-slate-400 dark:text-slate-500">Loading questions...</p>
        </div>
      ) : currentQuestion && !showResult ? (
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              {typeBadge(currentQuestion.type)}
              <span className="text-xs text-slate-400 dark:text-slate-500">
                {currentIndex + 1}/{questions.length}
              </span>
            </div>
            {currentQuestion.difficulty && (
              <span className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                currentQuestion.difficulty === 'easy' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400' :
                currentQuestion.difficulty === 'hard' ? 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400' :
                'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400'
              }`}>
                {currentQuestion.difficulty}
              </span>
            )}
          </div>

          <p className="text-sm font-medium text-slate-800 leading-relaxed dark:text-slate-100">{currentQuestion.question}</p>

          <div className="mt-4 space-y-2">
            {/* Multiple Choice / Scenario */}
            {(currentQuestion.type === 'multiple_choice' || currentQuestion.type === 'scenario') &&
              (currentQuestion.choices || []).map((opt, idx) => {
                const labels = ['A', 'B', 'C', 'D', 'E', 'F']
                const isCorrect = selectedAnswer !== null && opt === currentQuestion.correctAnswer
                const isWrong = selectedAnswer !== null && opt === selectedAnswer && opt !== currentQuestion.correctAnswer
                return (
                  <button
                    key={idx}
                    onClick={() => handleAnswerSelect(opt)}
                    disabled={selectedAnswer !== null}
                    className={`w-full rounded-lg border p-3 text-left text-sm transition ${
                      isCorrect ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400' :
                      isWrong ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-600 dark:bg-rose-900/20 dark:text-rose-400' :
                      selectedAnswer !== null ? 'border-slate-100 bg-slate-50 text-slate-400 dark:border-slate-700 dark:bg-slate-700/30 dark:text-slate-500' :
                      'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 dark:border-slate-600 dark:hover:border-slate-500 dark:hover:bg-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <span className="mr-2 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-slate-200 text-[10px] font-semibold text-slate-400 dark:border-slate-600 dark:text-slate-500">
                      {labels[idx]}
                    </span>
                    {opt}
                  </button>
                )
              })}

            {/* True / False */}
            {currentQuestion.type === 'true_false' &&
              ['True', 'False'].map((opt) => {
                const isCorrect = selectedAnswer !== null && opt === currentQuestion.correctAnswer
                const isWrong = selectedAnswer !== null && opt === selectedAnswer && opt !== currentQuestion.correctAnswer
                return (
                  <button
                    key={opt}
                    onClick={() => handleAnswerSelect(opt)}
                    disabled={selectedAnswer !== null}
                    className={`w-full rounded-lg border p-3 text-left text-sm font-medium transition ${
                      isCorrect ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400' :
                      isWrong ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-600 dark:bg-rose-900/20 dark:text-rose-400' :
                      selectedAnswer !== null ? 'border-slate-100 bg-slate-50 text-slate-400 dark:border-slate-700 dark:bg-slate-700/30 dark:text-slate-500' :
                      'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 dark:border-slate-600 dark:hover:border-slate-500 dark:hover:bg-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {opt}
                  </button>
                )
              })}

            {/* Fill in the Blank / Identification */}
            {(currentQuestion.type === 'fill_blank' || currentQuestion.type === 'identification') && (
              <div className="space-y-2">
                <input
                  type="text"
                  value={textInputVal}
                  onChange={(e) => setTextInputVal(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleTextSubmit()}
                  placeholder="Type your answer..."
                  disabled={selectedAnswer !== null}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 disabled:bg-slate-50 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:disabled:bg-slate-800"
                />
                {selectedAnswer === null && (
                  <button onClick={handleTextSubmit} className="rounded-lg bg-brand-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-brand-700">
                    Check Answer
                  </button>
                )}
              </div>
            )}

            {/* Matching */}
            {currentQuestion.type === 'matching' && currentQuestion.pairs && (
              <div className="space-y-2">
                {currentQuestion.pairs.map((pair, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="min-w-0 flex-1 truncate rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-600 dark:bg-slate-700/50 dark:text-slate-300">
                      {pair.item}
                    </span>
                    <select
                      value={matchingSelections[idx] || ''}
                      onChange={(e) => setMatchingSelections((prev) => ({ ...prev, [idx]: e.target.value }))}
                      disabled={selectedAnswer !== null}
                      className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs text-slate-600 outline-none focus:border-brand-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-300"
                    >
                      <option value="">Select...</option>
                      {currentQuestion.pairs.map((p, i) => (
                        <option key={i} value={p.match}>{p.match}</option>
                      ))}
                    </select>
                  </div>
                ))}
                {selectedAnswer === null && (
                  <button onClick={handleMatchingSubmit} className="rounded-lg bg-brand-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-brand-700">
                    Submit
                  </button>
                )}
              </div>
            )}

            {/* Ordering */}
            {currentQuestion.type === 'ordering' && (
              <div className="space-y-1.5">
                {orderingList.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-700">
                    <span className="text-[10px] font-semibold text-slate-400 w-4 dark:text-slate-500">{idx + 1}</span>
                    <span className="flex-1 text-xs text-slate-700 dark:text-slate-200">{item}</span>
                    <div className="flex gap-0.5">
                      <button
                        onClick={() => moveOrderingItem(idx, idx - 1)}
                        disabled={idx === 0 || selectedAnswer !== null}
                        className="rounded p-0.5 text-slate-400 hover:bg-slate-100 disabled:opacity-30 dark:text-slate-500 dark:hover:bg-slate-600"
                      >
                        <ArrowUp size={12} />
                      </button>
                      <button
                        onClick={() => moveOrderingItem(idx, idx + 1)}
                        disabled={idx === orderingList.length - 1 || selectedAnswer !== null}
                        className="rounded p-0.5 text-slate-400 hover:bg-slate-100 disabled:opacity-30 dark:text-slate-500 dark:hover:bg-slate-600"
                      >
                        <ArrowDown size={12} />
                      </button>
                    </div>
                  </div>
                ))}
                {selectedAnswer === null && (
                  <button onClick={submitOrdering} className="rounded-lg bg-brand-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-brand-700">
                    Submit Order
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Feedback */}
          {selectedAnswer !== null && (
            <div className={`mt-4 rounded-lg p-3 text-xs ${
              selectedAnswer === currentQuestion.correctAnswer || selectedAnswer === 'correct'
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
                : 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400'
            }`}>
              <div className="flex items-center gap-1.5 mb-1">
                {selectedAnswer === currentQuestion.correctAnswer || selectedAnswer === 'correct' ? (
                  <><CheckCircle2 size={14} /> Correct</>
                ) : (
                  <><XCircle size={14} /> Incorrect</>
                )}
              </div>
              {currentQuestion.explanation && (
                <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-400">{currentQuestion.explanation}</p>
              )}
            </div>
          )}

          {/* Next */}
          {selectedAnswer !== null && (
            <div className="mt-4 flex justify-end">
              <button onClick={nextQuestion} className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-brand-700">
                {currentIndex < questions.length - 1 ? 'Next' : 'See Results'} <ArrowRight size={14} />
              </button>
            </div>
          )}
        </div>
      ) : null}

      <ResultModal
        isOpen={showResult}
        score={score}
        total={questions.length}
        onClose={() => setShowResult(false)}
        onRetry={restartQuiz}
      />
    </motion.div>
  )
}
