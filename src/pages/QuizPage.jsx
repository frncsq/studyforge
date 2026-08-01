import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import ProgressBar from '../components/common/ProgressBar'
import { quizQuestions } from '../data/dummyData'

export default function QuizPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selected, setSelected] = useState('')

  const currentQuestion = quizQuestions[currentIndex]
  const progress = ((currentIndex + 1) / quizQuestions.length) * 100

  const handleNext = () => {
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1)
      setSelected('')
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-3xl">
      <Card className="p-6 sm:p-8">
        <div className="mb-6 flex items-center justify-between text-sm text-slate-500">
          <span>Quiz challenge</span>
          <span>
            {currentIndex + 1}/{quizQuestions.length}
          </span>
        </div>

        <ProgressBar value={progress} label="Quiz progress" />

        <h2 className="mt-8 text-2xl font-bold text-slate-800">{currentQuestion.question}</h2>

        <div className="mt-6 space-y-3">
          {currentQuestion.choices.map((choice) => {
            const isSelected = selected === choice
            return (
              <button
                key={choice}
                onClick={() => setSelected(choice)}
                className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-base font-medium transition ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-200 hover:bg-slate-50'
                }`}
              >
                <span>{choice}</span>
                {isSelected && <CheckCircle2 size={18} className="text-indigo-600" />}
              </button>
            )
          })}
        </div>

        <div className="mt-8 flex justify-end">
          <Button variant="primary" onClick={handleNext} className="px-5 py-3">
            {currentIndex === quizQuestions.length - 1 ? 'Finish Quiz' : 'Next Question'}
          </Button>
        </div>
      </Card>
    </motion.div>
  )
}
