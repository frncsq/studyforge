import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Save, Eraser, Trash2, Edit3, BookOpen, BrainCircuit, Plus, Layers } from 'lucide-react'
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

export default function DecksPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const activeTab = searchParams.get('tab') || 'list'

  const [decks, setDecks] = useState([])
  const [isLoadingDecks, setIsLoadingDecks] = useState(true)

  // AI Generation State
  const [notes, setNotes] = useState('')
  const [deckTitle, setDeckTitle] = useState('')
  const [description, setDescription] = useState('')
  const [summary, setSummary] = useState('')
  const [flashcards, setFlashcards] = useState([])
  const [multipleChoiceQuestions, setMultipleChoiceQuestions] = useState([])
  const [trueFalseQuestions, setTrueFalseQuestions] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)

  // Edit Deck Modal State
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
      toast.error('Failed to load study decks.')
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

      toast.success('Study materials generated and saved to PostgreSQL!')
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
    if (!window.confirm('Are you sure you want to delete this deck? This action cannot be undone.')) {
      return
    }

    try {
      const response = await api.delete(`/decks/${deckId}`)
      if (response.data.success) {
        toast.success('Deck deleted successfully.')
        setDecks((prev) => prev.filter((d) => d.id !== deckId))
      }
    } catch (error) {
      console.error('Delete deck failed:', error)
      toast.error('Failed to delete deck.')
    }
  }

  const handleOpenEditModal = (deck) => {
    setEditingDeck(deck)
    setEditTitle(deck.title)
    setEditDescription(deck.description || '')
  }

  const handleSaveEdit = async () => {
    if (!editTitle.trim()) {
      toast.error('Deck title cannot be empty.')
      return
    }

    setIsUpdating(true)
    try {
      const response = await api.put(`/decks/${editingDeck.id}`, {
        title: editTitle.trim(),
        description: editDescription.trim(),
      })

      if (response.data.success) {
        toast.success('Deck updated successfully.')
        setEditingDeck(null)
        fetchDecks()
      }
    } catch (error) {
      console.error('Update deck failed:', error)
      toast.error('Failed to update deck.')
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="space-y-6">
      {/* Header */}
      <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.04)] sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Study Workspace</p>
            <h1 className="mt-1 text-3xl font-bold text-slate-800">My Study Decks</h1>
          </div>

          <div className="flex items-center gap-2 rounded-2xl bg-slate-100 p-1.5">
            <button
              onClick={() => setSearchParams({ tab: 'list' })}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                activeTab !== 'create' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers size={16} /> Saved Decks ({decks.length})
            </button>
            <button
              onClick={() => setSearchParams({ tab: 'create' })}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                activeTab === 'create' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Plus size={16} /> Create with AI
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'create' ? (
        <div className="space-y-6">
          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-800">Generate New Study Deck</h2>
            <p className="mt-1 text-sm text-slate-500">Paste raw lecture notes, chapter text, or articles to generate flashcards and quizzes.</p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <Input
                label="Deck Title"
                placeholder="e.g. Cellular Biology Chapter 4"
                value={deckTitle}
                onChange={(e) => setDeckTitle(e.target.value)}
              />
              <Input
                label="Description / Category"
                placeholder="e.g. Science Exam Prep"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="mt-5">
              <TextArea
                label="Paste Study Notes"
                placeholder="Paste your study notes here..."
                rows={8}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                type="button"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3"
                onClick={handleGenerate}
                disabled={isGenerating}
              >
                {isGenerating ? <LoadingSpinner size="sm" /> : <Sparkles size={16} />}
                {isGenerating ? 'Generating...' : 'Generate with AI'}
              </Button>
              <Button
                type="button"
                variant="secondary"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3"
                onClick={clearContent}
              >
                <Eraser size={16} /> Clear
              </Button>
            </div>
          </Card>

          {(summary || flashcards.length > 0 || multipleChoiceQuestions.length > 0 || trueFalseQuestions.length > 0) && (
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Summary */}
              <Card className="p-5">
                <h3 className="text-lg font-bold text-slate-800">Generated Summary</h3>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700">{summary}</p>
              </Card>

              {/* Flashcards */}
              <Card className="p-5">
                <h3 className="text-lg font-bold text-slate-800">Flashcards ({flashcards.length})</h3>
                <div className="mt-3 space-y-3 max-h-96 overflow-y-auto pr-1">
                  {flashcards.map((card, idx) => (
                    <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm">
                      <p className="font-semibold text-slate-800">Q: {card.front}</p>
                      <p className="mt-1 text-slate-600">A: {card.back}</p>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Quiz */}
              <Card className="p-5">
                <h3 className="text-lg font-bold text-slate-800">Quiz Questions</h3>
                <div className="mt-3 space-y-3 max-h-96 overflow-y-auto pr-1">
                  {multipleChoiceQuestions.map((q, idx) => (
                    <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm">
                      <p className="font-semibold text-slate-800">{idx + 1}. {q.question}</p>
                      <p className="mt-1 text-xs font-semibold text-emerald-700">Answer: {q.answer}</p>
                    </div>
                  ))}
                  {trueFalseQuestions.map((q, idx) => (
                    <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm">
                      <p className="font-semibold text-slate-800">T/F: {q.question}</p>
                      <p className="mt-1 text-xs font-semibold text-emerald-700">Answer: {q.answer ? 'True' : 'False'}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}
        </div>
      ) : (
        /* Saved Decks List */
        <Card className="p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-800">Saved Decks</h2>
            <Button size="sm" onClick={() => setSearchParams({ tab: 'create' })} className="inline-flex items-center gap-2">
              <Plus size={16} /> New Deck
            </Button>
          </div>

          {isLoadingDecks ? (
            <div className="py-12 text-center">
              <LoadingSpinner size="lg" />
            </div>
          ) : decks.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {decks.map((deck) => (
                <div
                  key={deck.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-indigo-200 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-bold text-slate-800">{deck.title}</h3>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleOpenEditModal(deck)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 hover:text-indigo-600"
                          title="Edit Deck"
                        >
                          <Edit3 size={15} />
                        </button>
                        <button
                          onClick={() => handleDeleteDeck(deck.id)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-100 hover:text-rose-600"
                          title="Delete Deck"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                      {deck.description || 'No description provided.'}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-200 pt-4">
                    <div className="mb-4 flex items-center justify-between text-xs font-semibold text-slate-500">
                      <span>{deck.flashcards_count || 0} Flashcards</span>
                      <span>{deck.quizzes_count || 0} Quiz</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => navigate(`/study?deckId=${deck.id}`)}
                        className="w-full justify-center gap-1.5 text-xs"
                      >
                        <BookOpen size={14} /> Study
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => navigate(`/quiz?deckId=${deck.id}`)}
                        className="w-full justify-center gap-1.5 text-xs"
                      >
                        <BrainCircuit size={14} /> Quiz
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center">
              <Sparkles className="mx-auto h-10 w-10 text-indigo-400" />
              <h3 className="mt-3 text-lg font-bold text-slate-800">No decks found</h3>
              <p className="mt-1 text-sm text-slate-500">Create a deck manually or paste your notes to generate one with AI.</p>
              <Button onClick={() => setSearchParams({ tab: 'create' })} className="mt-5 inline-flex items-center gap-2">
                <Plus size={16} /> Create Deck with AI
              </Button>
            </div>
          )}
        </Card>
      )}

      {/* Edit Deck Modal */}
      {editingDeck && (
        <Modal isOpen={!!editingDeck} onClose={() => setEditingDeck(null)} title="Edit Deck Details">
          <div className="space-y-4 pt-2">
            <Input
              label="Deck Title"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Enter deck title"
            />
            <TextArea
              label="Description"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              placeholder="Enter description"
              rows={4}
            />
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => setEditingDeck(null)}>
                Cancel
              </Button>
              <Button onClick={handleSaveEdit} disabled={isUpdating}>
                {isUpdating ? <LoadingSpinner size="sm" /> : 'Save Changes'}
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </motion.div>
  )
}
