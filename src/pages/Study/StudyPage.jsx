import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Shuffle, Sparkles, Trophy } from 'lucide-react'
import Button from '../../components/ui/Button'
import { studyCards } from '../../data/studyCards'

export default function StudyPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)

  const totalCards = studyCards.length
  const currentCard = studyCards[currentIndex]
  const progress = ((currentIndex + 1) / totalCards) * 100

  const goToPrevious = () => {
    setIsFlipped(false)
    setCurrentIndex((prev) => (prev === 0 ? totalCards - 1 : prev - 1))
  }

  const goToNext = () => {
    setIsFlipped(false)
    setCurrentIndex((prev) => (prev === totalCards - 1 ? 0 : prev + 1))
  }

  const shuffleCards = () => {
    setIsFlipped(false)
    const shuffled = [...studyCards]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    const randomIndex = Math.floor(Math.random() * shuffled.length)
    setCurrentIndex(studyCards.findIndex((card) => card.id === shuffled[randomIndex].id))
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mx-auto max-w-5xl space-y-6">
      <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.04)] sm:p-8">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Deck</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-800">Biology Fundamentals</h1>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5 text-sm font-semibold text-indigo-700">
            <Trophy size={16} /> {currentIndex + 1}/{totalCards}
          </div>
        </div>

        <div className="mb-3 flex items-center justify-between text-sm text-slate-500">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
          <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.04)] sm:p-8">
        <div className="mb-4 flex justify-end">
          <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-100">
            <Sparkles size={15} /> {currentCard.difficulty}
          </button>
        </div>

        <div className="mx-auto max-w-2xl">
          <motion.div
            className="relative h-[320px] cursor-pointer rounded-[28px]"
            initial={false}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            style={{ transformStyle: 'preserve-3d' }}
            onClick={() => setIsFlipped((prev) => !prev)}
          >
            <div
              className="absolute inset-0 flex flex-col justify-between rounded-[28px] border border-slate-200 bg-gradient-to-br from-indigo-50 via-white to-blue-50 p-8 shadow-[0_25px_50px_rgba(79,70,229,0.08)] backface-hidden"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
                <span>Question</span>
                <span>{currentIndex + 1}</span>
              </div>
              <div className="flex items-center justify-center text-center">
                <p className="text-2xl font-bold leading-relaxed text-slate-800">{currentCard.question}</p>
              </div>
            </div>

            <div
              className="absolute inset-0 flex flex-col justify-between rounded-[28px] border border-slate-200 bg-gradient-to-br from-emerald-50 via-white to-emerald-100 p-8 shadow-[0_25px_50px_rgba(16,185,129,0.08)]"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
            >
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
                <span>Answer</span>
                <span>{currentIndex + 1}</span>
              </div>
              <div className="flex items-center justify-center text-center">
                <p className="text-xl font-semibold leading-relaxed text-slate-800">{currentCard.answer}</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" className="inline-flex items-center gap-2 rounded-full px-4 py-2.5">
              <ArrowLeft size={16} /> Previous
            </Button>
            <Button className="inline-flex items-center gap-2 rounded-full px-4 py-2.5" onClick={goToNext}>
              Next <ArrowRight size={16} />
            </Button>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" className="inline-flex items-center gap-2 rounded-full px-4 py-2.5" onClick={() => setIsFlipped((prev) => !prev)}>
              Show Answer
            </Button>
            <Button variant="secondary" className="inline-flex items-center gap-2 rounded-full px-4 py-2.5" onClick={shuffleCards}>
              <Shuffle size={16} /> Shuffle
            </Button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {['Easy', 'Medium', 'Hard'].map((level) => (
            <button
              key={level}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                level === 'Easy'
                  ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                  : level === 'Medium'
                    ? 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                    : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
              }`}
            >
              Mark {level}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
