import { motion } from 'framer-motion'
import { Sparkles, Trash2, Save, Eraser } from 'lucide-react'
import Button from '../../components/ui/Button'
import InputField from '../../components/ui/InputField'
import TextAreaField from '../../components/ui/TextAreaField'
import EmptyStateCard from '../../components/ui/EmptyStateCard'

export default function DecksPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-6">
      <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.04)] sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Create deck</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-800">New study deck</h1>
          </div>
        </div>
      </div>

      <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.04)] sm:p-8">
        <div className="grid gap-5 md:grid-cols-2">
          <InputField label="Deck Title" placeholder="Biology Review" />
          <InputField label="Subject" placeholder="Science" />
        </div>

        <div className="mt-5">
          <InputField label="Description" placeholder="Short overview of the deck" />
        </div>

        <div className="mt-5">
          <TextAreaField
            label="Paste Notes"
            placeholder="Paste your lecture notes, chapter summaries, or research here..."
            rows={10}
          />
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3">
            <Sparkles size={16} /> Generate with AI
          </Button>
          <Button variant="secondary" className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3">
            <Eraser size={16} /> Clear
          </Button>
          <Button variant="secondary" className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-50 px-5 py-3 text-emerald-700 hover:bg-emerald-100">
            <Save size={16} /> Save Deck
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_20px_45px_rgba(15,23,42,0.04)]">
          <h2 className="text-lg font-bold text-slate-800">Summary</h2>
          <div className="mt-4">
            <EmptyStateCard title="No AI content generated yet." />
          </div>
        </div>

        <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_20px_45px_rgba(15,23,42,0.04)]">
          <h2 className="text-lg font-bold text-slate-800">Flashcards</h2>
          <div className="mt-4">
            <EmptyStateCard title="No AI content generated yet." />
          </div>
        </div>

        <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_20px_45px_rgba(15,23,42,0.04)]">
          <h2 className="text-lg font-bold text-slate-800">Quiz</h2>
          <div className="mt-4">
            <EmptyStateCard title="No AI content generated yet." />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
