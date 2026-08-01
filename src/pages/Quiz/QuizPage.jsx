import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Clock3, Trophy } from 'lucide-react'
import Button from '../../components/ui/Button'
import ResultModal from '../../components/ui/ResultModal'
import { quizQuestions } from '../../data/quizQuestions'

export default function QuizPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)

  const currentQuestion = quizQuestions[currentIndex]
  const progress = ((currentIndex + 1) / quizQuestions.length) * 100

  const scoreLabel = useMemo(() => `${score}/${quizQuestions.length}`, [score])

  const handleAnswerSelect = (answer) => {
    setSelectedAnswer(answer)

    if (answer === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1)
    }
  }

  const handleNext = () => {
    if (currentIndex < quizQuestions.length - 1) {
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
    setShowResult(false)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mx-auto max-w-4xl space-y-6">
      <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.04)] sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Quick quiz</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-800">Biology Checkpoint</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600">
              <Clock3 size={15} /> 02:45
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700">
              <Trophy size={15} /> {scoreLabel}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between text-sm text-slate-500">
            <span>Question {currentIndex + 1}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
            <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.04)] sm:p-8">
        <h2 className="text-2xl font-bold leading-relaxed text-slate-800">{currentQuestion.question}</h2>

        <div className="mt-6 grid gap-3">
          {currentQuestion.choices.map((choice) => {
            const isSelected = selectedAnswer === choice
            const isCorrect = choice === currentQuestion.correctAnswer
            const showCorrect = selectedAnswer !== null && isCorrect
            const showWrong = selectedAnswer === choice && !isCorrect

            return (
              <button
                key={choice}
                onClick={() => handleAnswerSelect(choice)}
                className={`rounded-[22px] border px-4 py-4 text-left text-base font-medium transition ${
                  showCorrect
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                    : showWrong
                      ? 'border-rose-400 bg-rose-50 text-rose-700'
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

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
          <Button variant="secondary" className="rounded-full px-5 py-3" onClick={handlePrevious} disabled={currentIndex === 0}>
            <ArrowLeft size={16} className="mr-2" /> Previous
          </Button>

          <Button className="rounded-full px-5 py-3" onClick={handleNext}>
            {currentIndex === quizQuestions.length - 1 ? 'Finish Quiz' : 'Next'} <ArrowRight size={16} className="ml-2" />
          </Button>
        </div>
      </div>

      <ResultModal isOpen={showResult} score={score} total={quizQuestions.length} onClose={() => setShowResult(false)} onRetry={handleRetry} />
    </motion.div>
  )
}
