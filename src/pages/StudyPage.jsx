import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookText, BrainCircuit } from 'lucide-react'
import FlashCard from '../components/common/FlashCard'
import ProgressBar from '../components/common/ProgressBar'
import { flashcards } from '../data/dummyData'

export default function StudyPage() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const currentCard = flashcards[currentIndex]

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % flashcards.length)
  }

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-5xl space-y-8">
      <div className="rounded-[28px] bg-white p-6 shadow-xl shadow-slate-200/50">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex items-center gap-2 text-indigo-600">
            <BrainCircuit size={18} />
            <span className="text-sm font-semibold uppercase tracking-[0.2em]">Study session</span>
          </div>
          <div className="text-sm text-slate-500">
            Card {currentIndex + 1} of {flashcards.length}
          </div>
        </div>

        <ProgressBar value={((currentIndex + 1) / flashcards.length) * 100} label="Session progress" />
      </div>

      <div className="rounded-[32px] bg-gradient-to-br from-slate-50 via-white to-indigo-50 p-6 shadow-xl shadow-indigo-100">
        <FlashCard card={currentCard} onNext={handleNext} onPrevious={handlePrevious} />
      </div>
    </motion.div>
  )
}
