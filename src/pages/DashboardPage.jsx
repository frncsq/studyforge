import { motion } from 'framer-motion'
import { Bell, PencilLine, Sparkles } from 'lucide-react'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import ProgressBar from '../components/common/ProgressBar'
import { dashboardStats, recentDecks } from '../data/dummyData'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[28px] bg-gradient-to-r from-indigo-600 via-blue-500 to-indigo-500 p-6 text-white shadow-xl shadow-indigo-200 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-indigo-100">Welcome back</p>
          <h1 className="mt-2 text-3xl font-bold">Ava, your study momentum is strong.</h1>
        </div>

        <div className="flex items-center gap-3">
          <button className="rounded-xl bg-white/10 p-2.5 text-white transition hover:bg-white/15">
            <Bell size={18} />
          </button>
          <Button variant="secondary" className="bg-white text-indigo-700 hover:bg-slate-100">
            <PencilLine size={16} /> AI Generate
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {dashboardStats.map((stat, index) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }}>
            <Card className="h-full p-5">
              <p className="text-sm text-slate-500">{stat.label}</p>
              <div className="mt-4 flex items-end justify-between gap-2">
                <p className="text-3xl font-bold text-slate-800">{stat.value}</p>
                <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-600">{stat.change}</span>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
        <Card className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-800">Recent Decks</h2>
            <Button variant="ghost" className="text-indigo-600">View all</Button>
          </div>

          <div className="space-y-4">
            {recentDecks.map((deck) => (
              <div key={deck.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">{deck.subject}</p>
                    <h3 className="mt-1 text-lg font-bold text-slate-800">{deck.title}</h3>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                    <Sparkles size={12} /> {deck.flashcards} cards
                  </div>
                </div>
                <p className="mt-3 text-sm text-slate-600">{deck.description}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold text-slate-800">Study Progress</h2>
          <div className="mt-6 space-y-5">
            <ProgressBar value={76} label="Current goal" />
            <ProgressBar value={58} label="Week completion" />
            <ProgressBar value={92} label="Concept retention" />
          </div>
        </Card>
      </div>
    </div>
  )
}
