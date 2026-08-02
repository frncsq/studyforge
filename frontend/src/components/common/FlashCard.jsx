import { useState } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import Button from './Button'

export default function FlashCard({ card, onNext, onPrevious }) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div className="mx-auto max-w-xl">
      <div className="relative h-80 rounded-[28px] border border-slate-200 bg-gradient-to-br from-indigo-50 via-white to-blue-50 p-6 shadow-2xl shadow-indigo-100">
        <div className="absolute left-5 top-5 rounded-full bg-white/80 px-2.5 py-1 text-xs font-medium text-indigo-700 shadow-sm">
          {card.category}
        </div>

        <div className="flex h-full flex-col justify-center pt-10">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-slate-400">
            {isFlipped ? 'Answer' : 'Question'}
          </p>

          <p className="text-2xl font-semibold leading-relaxed text-slate-800">
            {isFlipped ? card.answer : card.question}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <Button variant="secondary" onClick={onPrevious} className="gap-2">
            <ArrowLeft size={16} /> Previous
          </Button>
          <Button variant="primary" onClick={onNext} className="gap-2">
            Next <ArrowRight size={16} />
          </Button>
        </div>

        <Button variant="ghost" onClick={() => setIsFlipped((prev) => !prev)} className="gap-2">
          <RotateCcw size={16} /> {isFlipped ? 'Hide Answer' : 'Show Answer'}
        </Button>
      </div>
    </div>
  )
}
