import { useEffect, useState } from 'react'
import { Sparkles, Eraser, Trash2, Edit3, BookOpen, BrainCircuit, Plus } from 'lucide-react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import Button from '../components/common/Button'
import Input from '../components/common/Input'
import TextArea from '../components/common/TextArea'
import LoadingSpinner from '../components/common/LoadingSpinner'
import Modal from '../components/common/Modal'
import Card from '../components/common/Card'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function StudyPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const activeTab = searchParams.get('tab') || 'list'

  const [decks, setDecks] = useState([])
  const [isLoadingDecks, setIsLoadingDecks] = useState(true)

  const [notes, setNotes] = useState('')
  const [deckTitle, setDeckTitle] = useState('')
  const [description, setDescription] = useState('')
  const [summary, setSummary] = useState('')
  const [flashcards, setFlashcards] = useState([])
  const [multipleChoiceQuestions, setMultipleChoiceQuestions] = useState([])
  const [trueFalseQuestions, setTrueFalseQuestions] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)

  const [editingDeck, setEditingDeck] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [isUpdating, setIsUpdating] = useState(false)

  const fetchDecks = async () => {
    setIsLoadingDecks(true)
    try {
      const response = await api.get('/decks')
      if (response.data.success) {
        setDecks(response.data.decks || [])
      }
    } catch (error) {
      console.error('Failed to load decks:', error)
      toast.error('Failed to load decks.')
    } finally {
      setIsLoadingDecks(false)
    }
  }

  useEffect(() => {
    fetchDecks()
  }, [])

  const handleGenerate = async () => {
    const trimmedNotes = notes.trim()
    if (!trimmedNotes) {
      toast.error('Please enter your notes before generating.')
      return
    }

    setIsGenerating(true)
    try {
      const response = await api.post('/generate', {
        notes: trimmedNotes,
        deck_title: deckTitle || 'Generated Deck',
        user_id: user?.id,
      })

      const data = response.data
      setSummary(data.summary || '')
      setFlashcards(data.flashcards || [])
      setMultipleChoiceQuestions(data.quiz?.multipleChoice || [])
      setTrueFalseQuestions(data.quiz?.trueFalse || [])

      toast.success('Study materials generated!')
      fetchDecks()
    } catch (error) {
      console.error('AI Generation failed:', error)
      toast.error(error.response?.data?.message || 'Failed to generate study materials.')
    } finally {
      setIsGenerating(false)
    }
  }

  const clearContent = () => {
    setNotes('')
    setDeckTitle('')
    setDescription('')
    setSummary('')
    setFlashcards([])
    setMultipleChoiceQuestions([])
    setTrueFalseQuestions([])
  }

  const handleDeleteDeck = async (deckId) => {
    if (!window.confirm('Delete this deck? This cannot be undone.')) return

    try {
      const response = await api.delete(`/decks/${deckId}`)
      if (response.data.success) {
        toast.success('Deck deleted.')
        setDecks((prev) => prev.filter((d) => d.id !== deckId))
      }
    } catch (error) {
      console.error('Delete failed:', error)
      toast.error('Failed to delete deck.')
    }
  }

  const handleSaveEdit = async () => {
    if (!editTitle.trim()) {
      toast.error('Title cannot be empty.')
      return
    }

    setIsUpdating(true)
    try {
      const response = await api.put(`/decks/${editingDeck.id}`, {
        title: editTitle.trim(),
        description: editDescription.trim(),
      })

      if (response.data.success) {
        toast.success('Deck updated.')
        setEditingDeck(null)
        fetchDecks()
      }
    } catch (error) {
      console.error('Update failed:', error)
      toast.error('Failed to update deck.')
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Tab Switcher */}
      <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 w-fit dark:border-slate-700 dark:bg-slate-800">
        <button
          onClick={() => setSearchParams({ tab: 'list' })}
          className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition ${
            activeTab !== 'create' ? 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-100' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          Decks ({decks.length})
        </button>
        <button
          onClick={() => setSearchParams({ tab: 'create' })}
          className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition ${
            activeTab === 'create' ? 'bg-brand-600 text-white' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          <Plus size={14} /> Create
        </button>
      </div>

      {activeTab === 'create' ? (
        <div className="space-y-5">
          <Card className="p-5">
            <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100">Generate Study Deck</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Paste lecture notes, chapter text, or articles to create flashcards and quizzes.</p>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Input
                label="Deck Title"
                placeholder="e.g. Cellular Biology Chapter 4"
                value={deckTitle}
                onChange={(e) => setDeckTitle(e.target.value)}
              />
              <Input
                label="Category (optional)"
                placeholder="e.g. Science"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="mt-4">
              <TextArea
                label="Study Notes"
                placeholder="Paste your study notes here..."
                rows={6}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="mt-4 flex gap-2">
              <Button onClick={handleGenerate} disabled={isGenerating}>
                {isGenerating ? <LoadingSpinner size="sm" /> : <Sparkles size={15} />}
                {isGenerating ? 'Generating...' : 'Generate'}
              </Button>
              <Button variant="ghost" onClick={clearContent}>
                <Eraser size={14} /> Clear
              </Button>
            </div>
          </Card>

          {(summary || flashcards.length > 0 || multipleChoiceQuestions.length > 0) && (
            <div className="grid gap-4 lg:grid-cols-3">
              <Card className="p-4">
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Summary</h3>
                <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-slate-600 dark:text-slate-400">{summary}</p>
              </Card>

              <Card className="p-4">
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Flashcards ({flashcards.length})</h3>
                <div className="mt-2 space-y-2 max-h-64 overflow-y-auto">
                  {flashcards.map((card, idx) => (
                    <div key={idx} className="rounded-lg border border-slate-100 bg-slate-50 p-2.5 text-xs dark:border-slate-600 dark:bg-slate-700/50">
                      <p className="font-medium text-slate-700 dark:text-slate-200">{card.front || card.question}</p>
                      <p className="mt-1 text-slate-500 dark:text-slate-400">{card.back || card.answer}</p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Quiz ({multipleChoiceQuestions.length + trueFalseQuestions.length})</h3>
                <div className="mt-2 space-y-2 max-h-64 overflow-y-auto">
                  {multipleChoiceQuestions.map((q, idx) => (
                    <div key={idx} className="rounded-lg border border-slate-100 bg-slate-50 p-2.5 text-xs dark:border-slate-600 dark:bg-slate-700/50">
                      <p className="font-medium text-slate-700 dark:text-slate-200">{q.question}</p>
                      <p className="mt-1 text-emerald-600 dark:text-emerald-400">{q.answer}</p>
                    </div>
                  ))}
                  {trueFalseQuestions.map((q, idx) => (
                    <div key={idx} className="rounded-lg border border-slate-100 bg-slate-50 p-2.5 text-xs dark:border-slate-600 dark:bg-slate-700/50">
                      <p className="font-medium text-slate-700 dark:text-slate-200">T/F: {q.question}</p>
                      <p className="mt-1 text-emerald-600 dark:text-emerald-400">{q.answer}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}
        </div>
      ) : (
        <Card className="p-5">
          {isLoadingDecks ? (
            <div className="py-12 text-center">
              <LoadingSpinner size="md" />
            </div>
          ) : decks.length > 0 ? (
            <div className="space-y-2">
              {decks.map((deck) => (
                <div
                  key={deck.id}
                  className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/50 px-4 py-3 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-700/30 dark:hover:bg-slate-700/50"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-medium text-slate-800 truncate dark:text-slate-200">{deck.title}</h3>
                      <span className="shrink-0 text-[11px] text-slate-400 dark:text-slate-500">{deck.flashcards_count || 0} cards</span>
                    </div>
                    {deck.description && (
                      <p className="mt-0.5 text-xs text-slate-400 truncate dark:text-slate-500">{deck.description}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-1 ml-3">
                    <button
                      onClick={() => {
                        setEditingDeck(deck)
                        setEditTitle(deck.title)
                        setEditDescription(deck.description || '')
                      }}
                      className="rounded-md p-1.5 text-slate-400 transition hover:bg-white hover:text-slate-600 dark:text-slate-500 dark:hover:bg-slate-600 dark:hover:text-slate-200"
                      title="Edit"
                    >
                      <Edit3 size={14} />
                    </button>
                    <button
                      onClick={() => handleDeleteDeck(deck.id)}
                      className="rounded-md p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:text-slate-500 dark:hover:bg-rose-900/20 dark:hover:text-rose-400"
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                    <div className="ml-1 flex items-center gap-1">
                      <button
                        onClick={() => navigate(`/decks?deckId=${deck.id}`)}
                        className="rounded-md px-2 py-1 text-xs font-medium text-slate-600 transition hover:bg-white dark:text-slate-400 dark:hover:bg-slate-600"
                      >
                        <BookOpen size={13} />
                      </button>
                      <button
                        onClick={() => navigate(`/quiz?deckId=${deck.id}`)}
                        className="rounded-md bg-brand-600 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-brand-700"
                      >
                        Quiz
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center">
              <Sparkles className="mx-auto h-8 w-8 text-slate-300 dark:text-slate-600" />
              <h3 className="mt-3 text-sm font-semibold text-slate-600 dark:text-slate-300">No decks yet</h3>
              <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">Create your first deck with AI.</p>
              <Button onClick={() => setSearchParams({ tab: 'create' })} size="sm" className="mt-4">
                <Plus size={14} /> Create Deck
              </Button>
            </div>
          )}
        </Card>
      )}

      {editingDeck && (
        <Modal isOpen={!!editingDeck} onClose={() => setEditingDeck(null)} title="Edit Deck">
          <div className="space-y-3">
            <Input
              label="Title"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />
            <TextArea
              label="Description"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              rows={3}
            />
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="ghost" onClick={() => setEditingDeck(null)}>
                Cancel
              </Button>
              <Button onClick={handleSaveEdit} disabled={isUpdating}>
                {isUpdating ? <LoadingSpinner size="sm" /> : 'Save'}
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
