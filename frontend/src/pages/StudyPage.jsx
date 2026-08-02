import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Shuffle, Sparkles, Trophy, BookOpen } from 'lucide-react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import Button from '../components/common/Button'
import LoadingSpinner from '../components/common/LoadingSpinner'
import Card from '../components/common/Card'
import api from '../services/api'
import toast from 'react-hot-toast'

export default function StudyPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const deckId = searchParams.get('deckId')

  const [decks, setDecks] = useState([])
  const [selectedDeck, setSelectedDeck] = useState(null)
  const [cards, setCards] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadDecksAndStudyData() {
      setIsLoading(true)
      try {
        const response = await api.get('/decks')
        if (response.data.success) {
          const fetchedDecks = response.data.decks || []
          setDecks(fetchedDecks)

          let targetDeckId = deckId ? Number(deckId) : fetchedDecks[0]?.id

          if (targetDeckId) {
            const detailResponse = await api.get(`/decks/${targetDeckId}`)
            if (detailResponse.data.success) {
              const deckData = detailResponse.data.deck
              setSelectedDeck(deckData)
              const fetchedCards = deckData.flashcards || []
              setCards(fetchedCards)
            }
          }
        }
      } catch (error) {
        console.error('Failed to load study deck:', error)
        toast.error('Failed to load study deck flashcards.')
      } finally {
        setIsLoading(false)
      }
    }

    loadDecksAndStudyData()
  }, [deckId])

  const handleSelectDeckChange = async (e) => {
    const newId = e.target.value
    if (!newId) return
    navigate(`/study?deckId=${newId}`)
  }

  const totalCards = cards.length
  const currentCard = cards[currentIndex]
  const progress = totalCards > 0 ? ((currentIndex + 1) / totalCards) * 100 : 0

  const goToPrevious = () => {
    setIsFlipped(false)
    setCurrentIndex((prev) => (prev === 0 ? totalCards - 1 : prev - 1))
  }

  const goToNext = () => {
    setIsFlipped(false)
    setCurrentIndex((prev) => (prev === totalCards - 1 ? 0 : prev + 1))
  }

  const shuffleCards = () => {
    setIsFlipped(false)
    if (cards.length < 2) return
    const shuffled = [...cards]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    setCards(shuffled)
    setCurrentIndex(0)
    toast.success('Flashcards shuffled!')
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mx-auto max-w-5xl space-y-6">
      {/* Deck Selector Header */}
      <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.04)] sm:p-8">
        <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Study Mode</p>
            <h1 className="mt-1 text-3xl font-bold text-slate-800">{selectedDeck ? selectedDeck.title : 'Study Deck'}</h1>
          </div>

          <div className="flex items-center gap-3">
            {decks.length > 0 && (
              <select
                value={selectedDeck?.id || ''}
                onChange={handleSelectDeckChange}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 outline-none focus:border-indigo-500"
              >
                {decks.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.title} ({d.flashcards_count || 0} cards)
                  </option>
                ))}
              </select>
            )}
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-700">
              <Trophy size={16} /> {totalCards > 0 ? `${currentIndex + 1}/${totalCards}` : '0 Cards'}
            </div>
          </div>
        </div>

        <div className="mb-2 flex items-center justify-between text-sm text-slate-500">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
          <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Main Flashcard Container */}
      {isLoading ? (
        <Card className="py-20 text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-3 text-sm text-slate-500">Loading flashcards from database...</p>
        </Card>
      ) : totalCards > 0 && currentCard ? (
        <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.04)] sm:p-8">
          <div className="mx-auto max-w-2xl">
            <motion.div
              className="relative h-[320px] cursor-pointer rounded-[28px]"
              initial={false}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              style={{ transformStyle: 'preserve-3d' }}
              onClick={() => setIsFlipped((prev) => !prev)}
            >
              {/* Question Side */}
              <div
                className="absolute inset-0 flex flex-col justify-between rounded-[28px] border border-slate-200 bg-gradient-to-br from-indigo-50 via-white to-blue-50 p-8 shadow-[0_25px_50px_rgba(79,70,229,0.08)]"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
                  <span>Question</span>
                  <span>Click card to flip</span>
                </div>
                <div className="flex items-center justify-center text-center">
                  <p className="text-2xl font-bold leading-relaxed text-slate-800">{currentCard.front || currentCard.question}</p>
                </div>
                <div className="text-center text-xs text-slate-400">Card {currentIndex + 1} of {totalCards}</div>
              </div>

              {/* Answer Side */}
              <div
                className="absolute inset-0 flex flex-col justify-between rounded-[28px] border border-slate-200 bg-gradient-to-br from-emerald-50 via-white to-emerald-100 p-8 shadow-[0_25px_50px_rgba(16,185,129,0.08)]"
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
              >
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
                  <span>Answer</span>
                  <span>Click card to flip</span>
                </div>
                <div className="flex items-center justify-center text-center">
                  <p className="text-xl font-semibold leading-relaxed text-slate-800">{currentCard.back || currentCard.answer}</p>
                </div>
                <div className="text-center text-xs text-slate-400">Card {currentIndex + 1} of {totalCards}</div>
              </div>
            </motion.div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" className="inline-flex items-center gap-2 rounded-full px-5 py-2.5" onClick={goToPrevious}>
                <ArrowLeft size={16} /> Previous
              </Button>
              <Button className="inline-flex items-center gap-2 rounded-full px-5 py-2.5" onClick={goToNext}>
                Next <ArrowRight size={16} />
              </Button>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                variant="secondary"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2.5"
                onClick={() => setIsFlipped((prev) => !prev)}
              >
                {isFlipped ? 'Show Question' : 'Show Answer'}
              </Button>
              <Button
                variant="secondary"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2.5"
                onClick={shuffleCards}
              >
                <Shuffle size={16} /> Shuffle
              </Button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Feedback:</span>
            {['Easy', 'Medium', 'Hard'].map((level) => (
              <button
                key={level}
                onClick={() => {
                  toast.success(`Marked as ${level}! Moving to next card.`)
                  goToNext()
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  level === 'Easy'
                    ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                    : level === 'Medium'
                      ? 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                      : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                }`}
              >
                Mark {level}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <Card className="p-12 text-center">
          <BookOpen className="mx-auto h-12 w-12 text-indigo-400" />
          <h3 className="mt-3 text-lg font-bold text-slate-800">No Flashcards Available</h3>
          <p className="mt-1 text-sm text-slate-500">This deck does not contain flashcards yet, or no deck was selected.</p>
          <Button onClick={() => navigate('/decks?tab=create')} className="mt-5 inline-flex items-center gap-2">
            <Sparkles size={16} /> Generate Flashcards with AI
          </Button>
        </Card>
      )}
    </motion.div>
  )
}
