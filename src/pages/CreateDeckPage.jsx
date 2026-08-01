import { motion } from 'framer-motion'
import { PlusCircle, FileText, Sparkles } from 'lucide-react'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import Input from '../components/common/Input'
import TextArea from '../components/common/TextArea'

export default function CreateDeckPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-4xl">
      <Card className="p-6 sm:p-8">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <PlusCircle size={22} />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">New deck</p>
            <h1 className="text-3xl font-bold text-slate-800">Create a study deck</h1>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Input label="Deck title" id="deck-title" placeholder="e.g. Cell Biology Review" />
          <Input label="Subject" id="deck-subject" placeholder="Biology" />
        </div>

        <div className="mt-5">
          <Input label="Description" id="deck-description" placeholder="Describe what this deck covers." />
        </div>

        <div className="mt-5">
          <TextArea
            label="Paste notes"
            id="deck-notes"
            placeholder="Paste chapter notes, lecture summaries, or textbook content here..."
            className="min-h-[220px]"
          />
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-700">
            <Sparkles size={15} /> AI-ready deck
          </div>
          <Button variant="primary" className="gap-2 px-5 py-3">
            <FileText size={16} /> Generate Flashcards
          </Button>
        </div>
      </Card>
    </motion.div>
  )
}
