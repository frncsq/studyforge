import { ArrowRight, BookOpen, Clock3 } from 'lucide-react'
import Button from './Button'

export default function DeckCard({ deck }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-200/60">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">{deck.subject}</p>
          <h3 className="mt-2 text-xl font-bold text-slate-800">{deck.title}</h3>
        </div>
        <div className="rounded-xl bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
          {deck.flashcards} cards
        </div>
      </div>

      <p className="mb-5 text-sm leading-6 text-slate-600">{deck.description}</p>

      <div className="mb-5 flex items-center gap-4 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5"><BookOpen size={14} /> {deck.flashcards} notes</span>
        <span className="inline-flex items-center gap-1.5"><Clock3 size={14} /> {deck.lastStudied}</span>
      </div>

      <div className="flex gap-2">
        <Button variant="primary" className="flex-1">Study</Button>
        <Button variant="secondary" className="flex-1">Edit</Button>
        <Button variant="danger" className="flex-1">Delete</Button>
      </div>
    </div>
  )
}
