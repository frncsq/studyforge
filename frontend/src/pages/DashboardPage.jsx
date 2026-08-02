import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Bell, BrainCircuit, Clock3, Layers3, PencilLine, Sparkles, Trophy, Zap } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import ProgressBar from '../components/common/ProgressBar'
import LoadingSpinner from '../components/common/LoadingSpinner'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import toast from 'react-hot-toast'

export default function DashboardPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [decks, setDecks] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchDecks() {
      try {
        const response = await api.get('/decks')
        if (response.data.success) {
          setDecks(response.data.decks || [])
        }
      } catch (error) {
        console.error('Failed to fetch dashboard decks:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchDecks()
  }, [])

  const firstName = user?.name ? user.name.split(' ')[0] : 'Learner'
  const totalCards = decks.reduce((acc, d) => acc + (d.flashcards_count || 0), 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[32px] bg-gradient-to-r from-indigo-600 via-blue-500 to-indigo-500 p-6 text-white shadow-xl shadow-indigo-200 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-indigo-100">Welcome back</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            {firstName}, your study momentum is strong.
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => toast('No new notifications.', { icon: '🔔' })}
            className="rounded-xl bg-white/10 p-2.5 text-white transition hover:bg-white/15"
          >
            <Bell size={18} />
          </button>
          <Button
            variant="secondary"
            onClick={() => navigate('/decks?tab=create')}
            className="bg-white text-indigo-700 hover:bg-slate-100 shadow-md"
          >
            <Sparkles size={16} className="mr-2" /> AI Generate Deck
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
          <Card className="h-full p-5">
            <p className="text-sm text-slate-500">Total Decks Saved</p>
            <div className="mt-4 flex items-end justify-between gap-2">
              <p className="text-3xl font-bold text-slate-800">{decks.length}</p>
              <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-600">Active Decks</span>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
          <Card className="h-full p-5">
            <p className="text-sm text-slate-500">Total Active Cards</p>
            <div className="mt-4 flex items-end justify-between gap-2">
              <p className="text-3xl font-bold text-slate-800">{totalCards}</p>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">Flashcards</span>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}>
          <Card className="h-full p-5">
            <p className="text-sm text-slate-500">Active Study Streak</p>
            <div className="mt-4 flex items-end justify-between gap-2">
              <p className="text-3xl font-bold text-slate-800">12 Days</p>
              <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-600">⚡ Streak</span>
            </div>
          </Card>
        </motion.div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
        <Card className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">Decks</p>
              <h2 className="mt-1 text-2xl font-bold text-slate-800">Recent Saved Decks</h2>
            </div>
            <Link to="/decks" className="text-sm font-semibold text-indigo-600 hover:underline">
              View all
            </Link>
          </div>

          {isLoading ? (
            <div className="py-12 text-center">
              <LoadingSpinner size="lg" />
            </div>
          ) : decks.length > 0 ? (
            <div className="space-y-4">
              {decks.slice(0, 4).map((deck) => (
                <div key={deck.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:border-indigo-200">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">{deck.title}</h3>
                      <p className="mt-1 text-sm text-slate-600 line-clamp-1">{deck.description || 'No description provided.'}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                        <Sparkles size={12} /> {deck.flashcards_count || 0} cards
                      </span>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => navigate(`/study?deckId=${deck.id}`)}
                        className="rounded-full text-xs"
                      >
                        Study
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => navigate(`/quiz?deckId=${deck.id}`)}
                        className="rounded-full text-xs"
                      >
                        Quiz
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center">
              <Sparkles className="mx-auto h-8 w-8 text-indigo-400" />
              <p className="mt-3 text-base font-semibold text-slate-700">No decks generated yet</p>
              <p className="mt-1 text-sm text-slate-500">Paste your study notes to generate your first AI deck.</p>
              <Button onClick={() => navigate('/decks?tab=create')} className="mt-4 inline-flex items-center gap-2">
                <PencilLine size={16} /> Create Deck with AI
              </Button>
            </div>
          )}
        </Card>

        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-bold text-slate-800">Quick Actions</h2>
            <div className="mt-5 grid gap-3">
              <button
                onClick={() => navigate('/decks?tab=create')}
                className="flex items-center justify-between rounded-2xl border border-indigo-100 bg-indigo-50 px-4 py-3.5 text-left text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100"
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles size={18} /> Generate Deck with AI
                </span>
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => navigate('/decks')}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-left text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"
              >
                <span className="inline-flex items-center gap-2">
                  <Layers3 size={18} /> My Saved Decks
                </span>
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => navigate('/study')}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-left text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"
              >
                <span className="inline-flex items-center gap-2">
                  <BrainCircuit size={18} /> Study Mode (Flashcards)
                </span>
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => navigate('/quiz')}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-left text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"
              >
                <span className="inline-flex items-center gap-2">
                  <Trophy size={18} /> Take Quiz
                </span>
                <ArrowRight size={16} />
              </button>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold text-slate-800">Study Retention</h2>
            <div className="mt-6 space-y-4">
              <ProgressBar value={88} label="Weekly Recall Rate" />
              <ProgressBar value={74} label="Quiz Accuracy" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
