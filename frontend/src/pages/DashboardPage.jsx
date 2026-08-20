import { useEffect, useState } from 'react'
import { Sparkles, BookOpen, BrainCircuit } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import LoadingSpinner from '../components/common/LoadingSpinner'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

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
  const totalQuizzes = decks.reduce((acc, d) => acc + (d.quizzes_count || 0), 0)

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Welcome */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Welcome back</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-800 dark:text-slate-100">Hey {firstName}, ready to study?</h1>
          </div>
           <Button onClick={() => navigate('/study?tab=create')} size="md">
            <Sparkles size={15} /> New Deck
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Decks</p>
          <p className="mt-2 text-2xl font-bold text-slate-800 dark:text-slate-100">{decks.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Flashcards</p>
          <p className="mt-2 text-2xl font-bold text-slate-800 dark:text-slate-100">{totalCards}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Quizzes</p>
          <p className="mt-2 text-2xl font-bold text-slate-800 dark:text-slate-100">{totalQuizzes}</p>
        </Card>
      </div>

      {/* Recent Decks */}
      <Card className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100">Recent Decks</h2>
          {decks.length > 0 && (
            <button
              onClick={() => navigate('/study')}
              className="text-xs font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
            >
              View all
            </button>
          )}
        </div>

        {isLoading ? (
          <div className="py-10 text-center">
            <LoadingSpinner size="md" />
          </div>
        ) : decks.length > 0 ? (
          <div className="space-y-2">
            {decks.slice(0, 5).map((deck) => (
              <div
                key={deck.id}
                className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/50 px-4 py-3 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-700/30 dark:hover:bg-slate-700/50"
              >
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-medium text-slate-800 truncate dark:text-slate-200">{deck.title}</h3>
                  <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">{deck.flashcards_count || 0} cards</p>
                </div>
                <div className="flex items-center gap-1.5 ml-3">
                  <button
                    onClick={() => navigate(`/decks?deckId=${deck.id}`)}
                    className="rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-white hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-600 dark:hover:text-slate-200"
                  >
                    Study
                  </button>
                  <button
                    onClick={() => navigate(`/quiz?deckId=${deck.id}`)}
                    className="rounded-md bg-brand-600 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-brand-700"
                  >
                    Quiz
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-10 text-center">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">No decks yet</p>
            <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">Paste your notes to generate your first study deck.</p>
            <Button onClick={() => navigate('/study?tab=create')} size="sm" className="mt-4">
              <Sparkles size={14} /> Create with AI
            </Button>
          </div>
        )}
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-3">
        <button
          onClick={() => navigate('/study?tab=create')}
          className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-center transition hover:border-brand-200 hover:bg-brand-50/50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-brand-500/30 dark:hover:bg-brand-900/20"
        >
          <Sparkles size={18} className="text-brand-600 dark:text-brand-400" />
          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Generate</span>
        </button>
        <button
          onClick={() => navigate('/decks')}
          className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-center transition hover:border-brand-200 hover:bg-brand-50/50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-brand-500/30 dark:hover:bg-brand-900/20"
        >
          <BookOpen size={18} className="text-brand-600 dark:text-brand-400" />
          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Study</span>
        </button>
        <button
          onClick={() => navigate('/quiz')}
          className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-center transition hover:border-brand-200 hover:bg-brand-50/50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-brand-500/30 dark:hover:bg-brand-900/20"
        >
          <BrainCircuit size={18} className="text-brand-600 dark:text-brand-400" />
          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Quiz</span>
        </button>
      </div>
    </div>
  )
}
