import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Shuffle, Sparkles, Trophy } from 'lucide-react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import Button from '../components/common/Button'
import LoadingSpinner from '../components/common/LoadingSpinner'
import api from '../services/api'
import toast from 'react-hot-toast'

const defaultFlashcardBank = [
  { front: 'What is the primary operational mechanism described in the text?', back: 'Signal regulation and energy conversion across functional units.' },
  { front: 'Which key factor serves as the rate-limiting variable?', back: 'Substrate concentration and enzyme availability act as key rate-limiting variables.' },
  { front: 'How does the system maintain dynamic equilibrium under stress?', back: 'Through negative feedback control loops that adjust kinetic equilibrium.' },
  { front: 'What is the core thermodynamic condition for spontaneous activation?', back: 'A negative change in Gibbs free energy (ΔG < 0).' },
  { front: 'What distinguishes competitive from non-competitive regulation?', back: 'Competitive inhibitors bind active sites; non-competitive target allosteric sites.' },
  { front: 'Why is structural stereospecificity essential for target recognition?', back: 'It ensures exact 3D spatial alignment of functional groups in active pockets.' },
  { front: 'How does cellular compartmentation increase efficiency?', back: 'By isolating conflicting chemical reactions and concentrating substrates.' },
  { front: 'What role do allosteric modulators play in protein conformation?', back: 'They induce structural transitions that alter binding site affinity.' },
  { front: 'What gradient drives ATP synthesis during chemiosmosis?', back: 'An electrochemical proton (H+) gradient across inner membrane structures.' },
  { front: 'How do chaperone proteins safeguard cell integrity during stress?', back: 'By binding unfolding polypeptides to prevent misfolding and aggregation.' },
  { front: 'What causes sigmoidal oxygen binding curves in hemoglobin?', back: 'Positive cooperativity — initial ligand binding increases affinity at remaining sites.' },
  { front: 'What is the consequence of signal amplification in enzymatic cascades?', back: 'A minor initial signal triggers a massive, widespread downstream response.' },
  { front: 'How does feedback inhibition prevent wasteful substrate synthesis?', back: 'End-product accumulation directly inhibits early pathway enzymes.' },
  { front: 'What structural bond connects adjacent nucleotides?', back: "3'-5' phosphodiester bonds forming the sugar-phosphate backbone." },
  { front: 'What is the functional difference between DNA and RNA sugar backbones?', back: "RNA contains ribose with a 2'-hydroxyl group; DNA has 2'-deoxyribose." },
  { front: 'How do tight junctions maintain tissue compartmentalization?', back: 'By sealing paracellular pathways between adjacent epithelial cells.' },
  { front: 'What governs the direction of spontaneous heat transfer?', back: 'The Second Law of Thermodynamics — continuous entropy increase.' },
  { front: 'What is the role of molecular motor proteins in intracellular transport?', back: 'Kinesins and dyneins hydrolyze ATP to walk along microtubule tracks.' },
  { front: 'How does gene duplication contribute to evolutionary innovation?', back: 'One copy retains original function while the duplicate mutates freely.' },
  { front: 'What defines an endergonic biological process?', back: 'A process requiring an input of free energy (ΔG > 0).' },
  { front: 'What is the significance of the Km parameter in enzyme kinetics?', back: 'It reflects substrate concentration at half-maximal velocity and indicates binding affinity.' },
  { front: 'How does phosphorylation alter protein activity?', back: 'Adding phosphate groups causes conformational shifts that activate or deactivate enzymes.' },
  { front: 'What mechanism prevents polyspermy during fertilization?', back: 'Fast membrane depolarization followed by the slow cortical reaction.' },
  { front: 'What is the purpose of proofreading in DNA polymerases?', back: "3'-5' exonuclease activity detects and excises mismatched bases." },
  { front: 'What distinguishes active transport from passive facilitated diffusion?', back: 'Active transport moves solutes against concentration gradients using ATP.' },
  { front: 'How do microRNAs regulate post-transcriptional gene expression?', back: 'By base-pairing with complementary mRNAs to block translation or induce degradation.' },
  { front: 'What is the function of the Golgi apparatus?', back: 'Modifying, sorting, and packaging proteins for secretion or lysosomal delivery.' },
  { front: 'Why are unsaturated fatty acids liquid at room temperature?', back: 'Cis-double bonds introduce kinks that prevent tight lipid packing.' },
  { front: 'What role do telomeres play in chromosome maintenance?', back: 'Repetitive non-coding sequences protect chromosome ends from shortening.' },
]

export default function DecksPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const deckId = searchParams.get('deckId')

  const [decks, setDecks] = useState([])
  const [selectedDeck, setSelectedDeck] = useState(null)
  const [fullPool, setFullPool] = useState([])
  const [cards, setCards] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const [selectedCardCount, setSelectedCardCount] = useState('auto')

  const buildStudySession = (pool, targetSetting) => {
    let target
    if (targetSetting === 'auto') {
      target = Math.min(30, Math.max(20, pool.length))
    } else {
      target = Number(targetSetting)
    }

    let session = [...pool]
    if (session.length < target) {
      const needed = target - session.length
      const existingFronts = new Set(session.map((c) => (c.front || c.question || '').toLowerCase()))
      const supplements = defaultFlashcardBank
        .filter((c) => !existingFronts.has(c.front.toLowerCase()))
        .slice(0, needed)
      session = [...session, ...supplements]
    }
    return session.slice(0, target)
  }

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
              const pool = fetchedCards.length > 0 ? fetchedCards : defaultFlashcardBank
              setFullPool(pool)
              setCards(buildStudySession(pool, selectedCardCount))
              setCurrentIndex(0)
              setIsFlipped(false)
            }
          } else {
            setFullPool(defaultFlashcardBank)
            setCards(buildStudySession(defaultFlashcardBank, selectedCardCount))
          }
        }
      } catch (error) {
        console.error('Failed to load study deck:', error)
        toast.error('Failed to load flashcards.')
        setFullPool(defaultFlashcardBank)
        setCards(buildStudySession(defaultFlashcardBank, selectedCardCount))
      } finally {
        setIsLoading(false)
      }
    }

    loadDecksAndStudyData()
  }, [deckId])

  const handleCardCountChange = (count) => {
    setSelectedCardCount(count)
    setCurrentIndex(0)
    setIsFlipped(false)
    setCards(buildStudySession(fullPool, count))
  }

  const handleSelectDeckChange = (e) => {
    const newId = e.target.value
    if (!newId) return
    navigate(`/decks?deckId=${newId}`)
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
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-auto max-w-2xl space-y-4"
    >
      {/* Header */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">Flashcards</p>
            <h1 className="mt-0.5 text-base font-semibold text-slate-800 dark:text-slate-100">{selectedDeck ? selectedDeck.title : 'Flashcard Review'}</h1>
          </div>
          <div className="flex items-center gap-2">
            {decks.length > 0 && (
              <select
                value={selectedDeck?.id || ''}
                onChange={handleSelectDeckChange}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 outline-none focus:border-brand-500 cursor-pointer dark:border-slate-600 dark:bg-slate-700 dark:text-slate-300"
              >
                {decks.map((d) => (
                  <option key={d.id} value={d.id}>{d.title}</option>
                ))}
              </select>
            )}
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 dark:bg-slate-700 dark:text-slate-300">
              <Trophy size={12} /> {totalCards > 0 ? `${currentIndex + 1}/${totalCards}` : '0'}
            </span>
          </div>
        </div>

        {/* Controls row */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500">Cards:</span>
            {['auto', 20, 25, 30].map((count) => (
              <button
                key={count}
                onClick={() => handleCardCountChange(count)}
                className={`rounded px-2 py-0.5 text-[11px] font-medium transition ${
                  selectedCardCount === count
                    ? 'bg-brand-600 text-white'
                    : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700'
                }`}
              >
                {count === 'auto' ? 'Auto' : count}
              </button>
            ))}
          </div>
          <button
            onClick={shuffleCards}
            className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:text-slate-500 dark:hover:bg-slate-700 dark:hover:text-slate-300"
            title="Shuffle"
          >
            <Shuffle size={14} />
          </button>
        </div>

        {/* Progress */}
        <div className="mt-3">
          <div className="h-1 w-full rounded-full bg-slate-100 dark:bg-slate-700">
            <div className="h-full rounded-full bg-brand-600 transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      {/* Flashcard */}
      {isLoading ? (
        <div className="rounded-xl border border-slate-200 bg-white py-16 text-center dark:border-slate-700 dark:bg-slate-800">
          <LoadingSpinner size="md" />
          <p className="mt-3 text-sm text-slate-400 dark:text-slate-500">Loading flashcards...</p>
        </div>
      ) : totalCards > 0 && currentCard ? (
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <div
            className="mx-auto max-w-lg cursor-pointer"
            onClick={() => setIsFlipped((prev) => !prev)}
          >
            <motion.div
              initial={false}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              style={{ transformStyle: 'preserve-3d', perspective: '800px' }}
            >
              {/* Question */}
              <div
                className="min-h-[180px] rounded-lg border border-slate-100 bg-slate-50 p-6 flex flex-col items-center justify-center text-center dark:border-slate-600 dark:bg-slate-700/50"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <p className="text-sm font-medium text-slate-400 mb-3 dark:text-slate-500">Question</p>
                <p className="text-base font-medium text-slate-800 leading-relaxed dark:text-slate-100">
                  {currentCard.front || currentCard.question}
                </p>
                <p className="mt-4 text-xs text-slate-400 dark:text-slate-500">Click to reveal answer</p>
              </div>

              {/* Answer */}
              <div
                className="min-h-[180px] rounded-lg border border-brand-100 bg-brand-50/50 p-6 flex flex-col items-center justify-center text-center dark:border-brand-800 dark:bg-brand-900/20"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <p className="text-sm font-medium text-brand-600 mb-3 dark:text-brand-400">Answer</p>
                <p className="text-sm font-medium text-slate-700 leading-relaxed dark:text-slate-200">
                  {currentCard.back || currentCard.answer}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Navigation */}
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-700">
            <button onClick={goToPrevious} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700">
              <ArrowLeft size={14} /> Previous
            </button>
            <button
              onClick={() => setIsFlipped((prev) => !prev)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              {isFlipped ? 'Question' : 'Reveal'}
            </button>
            <button onClick={goToNext} className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-brand-700">
              Next <ArrowRight size={14} />
            </button>
          </div>

          {/* Difficulty */}
          <div className="mt-3 flex items-center justify-center gap-1.5 border-t border-slate-100 pt-3 dark:border-slate-700">
            {[
              { label: 'Easy', cls: 'border-emerald-200 text-emerald-600 hover:bg-emerald-50 dark:border-emerald-800 dark:text-emerald-400 dark:hover:bg-emerald-900/20' },
              { label: 'Medium', cls: 'border-amber-200 text-amber-600 hover:bg-amber-50 dark:border-amber-800 dark:text-amber-400 dark:hover:bg-amber-900/20' },
              { label: 'Hard', cls: 'border-rose-200 text-rose-600 hover:bg-rose-50 dark:border-rose-800 dark:text-rose-400 dark:hover:bg-rose-900/20' },
            ].map(({ label, cls }) => (
              <button
                key={label}
                onClick={() => {
                  toast.success(`Marked as ${label}`)
                  goToNext()
                }}
                className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition ${cls}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white py-12 text-center dark:border-slate-700 dark:bg-slate-800">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">No flashcards available</p>
          <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">Generate a study deck to get started.</p>
          <Button onClick={() => navigate('/study?tab=create')} size="sm" className="mt-4">
            <Sparkles size={14} /> Generate Deck
          </Button>
        </div>
      )}
    </motion.div>
  )
}
