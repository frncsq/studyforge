import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import Button from '../components/common/Button'
import DeckCard from '../components/common/DeckCard'
import { studyDecks } from '../data/dummyData'

export default function MyDecksPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[28px] bg-white p-6 shadow-lg shadow-slate-200/50 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Library</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-800">My Decks</h1>
        </div>
        <Button variant="primary" className="gap-2">
          <Plus size={16} /> New deck
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {studyDecks.map((deck, index) => (
          <motion.div key={deck.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}>
            <DeckCard deck={deck} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
