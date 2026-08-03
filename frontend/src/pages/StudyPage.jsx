import { useEffect, useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Shuffle, Sparkles, Trophy, BookOpen, Layers } from 'lucide-react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import Button from '../components/common/Button'
import LoadingSpinner from '../components/common/LoadingSpinner'
import Card from '../components/common/Card'
import api from '../services/api'
import toast from 'react-hot-toast'

// Default supplementary flashcard bank for pool expansion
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
  { front: 'How does Le Chatelier\'s Principle explain metabolic flux under substrate load?', back: 'Increasing reactant concentrations shifts equilibrium toward product formation.' },
]

export default function StudyPage() {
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

  // Card count selector: 'auto' | 20 | 25 | 30
  const [selectedCardCount, setSelectedCardCount] = useState('auto')

  // Build study session cards from pool + target count
  const buildStudySession = (pool, targetSetting) => {
    let target
    if (targetSetting === 'auto') {
      // Auto: scale 20-30 based on available pool size
      target = Math.min(30, Math.max(20, pool.length))
    } else {
      target = Number(targetSetting)
    }

    let session = [...pool]

    // If pool is smaller than target, pad with supplementary cards
    if (session.length < target) {
      const needed = target - session.length
      const existingFronts = new Set(session.map((c) => (c.front || c.question || '').toLowerCase()))
      const supplements = defaultFlashcardBank
        .filter((c) => !existingFronts.has(c.front.toLowerCase()))
        .slice(0, needed)
      session = [...session, ...supplements]
    }

    // Slice to exact target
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
            // No decks — use default bank
            setFullPool(defaultFlashcardBank)
            setCards(buildStudySession(defaultFlashcardBank, selectedCardCount))
          }
        }
      } catch (error) {
        console.error('Failed to load study deck:', error)
        toast.error('Failed to load study deck flashcards.')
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
    const session = buildStudySession(fullPool, count)
    setCards(session)
    toast.success(`Study session set to ${count === 'auto' ? 'Auto (20-30)' : count} cards!`)
  }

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
      <div className="rounded-[14px] border border-slate-200/80 bg-white p-4 sm:p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
        <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-indigo-600">Study Mode</p>
            <h1 className="mt-0.5 text-[22px] sm:text-[24px] font-bold tracking-tight text-slate-800">{selectedDeck ? selectedDeck.title : 'Study Deck'}</h1>
          </div>

          <div className="flex items-center gap-2 text-[13px]">
            {decks.length > 0 && (
              <select
                value={selectedDeck?.id || ''}
                onChange={handleSelectDeckChange}
                className="h-[32px] rounded-[8px] border border-slate-200 bg-slate-50/80 px-2.5 text-[13px] font-medium text-slate-700 outline-none transition-all hover:bg-slate-100 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 cursor-pointer max-w-[200px] truncate"
              >
                {decks.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.title} ({d.flashcards_count || 0})
                  </option>
                ))}
              </select>
            )}
            <div className="inline-flex h-[32px] items-center gap-1.5 rounded-[8px] border border-indigo-100 bg-indigo-50/60 px-2.5 font-semibold text-indigo-700">
              <Trophy size={14} className="text-indigo-600" />
              <span>{totalCards > 0 ? `${currentIndex + 1}/${totalCards}` : '0'}</span>
            </div>
          </div>
        </div>

        {/* Card Count Selector (Auto, 20, 25, 30) */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Layers size={13} className="text-slate-400" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Cards:</span>
            <div className="flex items-center gap-0.5 rounded-[8px] border border-slate-200/80 bg-slate-100/70 p-0.5">
              {['auto', 20, 25, 30].map((count) => (
                <button
                  key={count}
                  onClick={() => handleCardCountChange(count)}
                  className={`h-[24px] px-2.5 text-[11px] font-bold rounded-[5px] transition-all duration-200 ${selectedCardCount === count
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/60'
                    }`}
                >
                  {count === 'auto' ? 'Auto' : count}
                </button>
              ))}
            </div>
          </div>
          <span className="text-[10px] font-medium text-slate-400">
            {selectedCardCount === 'auto' ? `Auto: ${totalCards} cards` : `${totalCards} loaded`}
          </span>
        </div>

        <div className="mb-1 flex items-center justify-between text-[12px] font-medium text-slate-500">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-[6px] w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-indigo-600 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Main Flashcard Container */}
      {isLoading ? (
        <Card className="py-20 text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-3 text-sm text-slate-500">Loading flashcards from database...</p>
        </Card>
      ) : totalCards > 0 && currentCard ? (
        <div className="rounded-[14px] border border-slate-200/80 bg-white p-4 sm:p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
          <div className="mx-auto max-w-xl">
            <motion.div
              className="relative h-[220px] cursor-pointer rounded-[12px]"
              initial={false}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
              style={{ transformStyle: 'preserve-3d', perspective: '1200px' }}
              onClick={() => setIsFlipped((prev) => !prev)}
            >
              {/* Question Side */}
              <div
                className="absolute inset-0 flex flex-col justify-between rounded-[12px] border border-slate-200/60 bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 px-6 py-5"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-indigo-100/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-indigo-600">Question</span>
                  <span className="text-[10px] font-medium text-slate-400">Tap to reveal</span>
                </div>
                <div className="flex flex-1 items-center justify-center px-2 text-center">
                  <p className="text-[17px] font-semibold leading-snug text-slate-800">{currentCard.front || currentCard.question}</p>
                </div>
                <div className="text-center text-[11px] font-medium text-slate-400">{currentIndex + 1} / {totalCards}</div>
              </div>

              {/* Answer Side */}
              <div
                className="absolute inset-0 flex flex-col justify-between rounded-[12px] border border-emerald-200/50 bg-gradient-to-br from-emerald-50/60 via-white to-emerald-50/30 px-6 py-5"
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-emerald-100/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-emerald-700">Answer</span>
                  <span className="text-[10px] font-medium text-slate-400">Tap to flip back</span>
                </div>
                <div className="flex flex-1 items-center justify-center px-2 text-center">
                  <p className="text-[15px] font-medium leading-relaxed text-slate-700">{currentCard.back || currentCard.answer}</p>
                </div>
                <div className="text-center text-[11px] font-medium text-slate-400">{currentIndex + 1} / {totalCards}</div>
              </div>
            </motion.div>
          </div>

          {/* Compact Controls Row */}
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
            <div className="flex items-center gap-2">
              <button onClick={goToPrevious} className="inline-flex h-[34px] items-center gap-1.5 rounded-[8px] border border-slate-200 bg-white px-3 text-[13px] font-medium text-slate-700 transition-all hover:-translate-y-[1px] hover:border-slate-300 hover:bg-slate-50 active:translate-y-0">
                <ArrowLeft size={14} /> Prev
              </button>
              <button onClick={goToNext} className="inline-flex h-[34px] items-center gap-1.5 rounded-[8px] bg-indigo-600 px-3.5 text-[13px] font-medium text-white shadow-xs transition-all hover:-translate-y-[1px] hover:bg-indigo-500 active:translate-y-0">
                Next <ArrowRight size={14} />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setIsFlipped((prev) => !prev)}
                className="inline-flex h-[34px] items-center gap-1.5 rounded-[8px] border border-slate-200 bg-white px-3 text-[12px] font-medium text-slate-600 transition-all hover:bg-slate-50"
              >
                {isFlipped ? 'Question' : 'Answer'}
              </button>
              <button
                onClick={shuffleCards}
                className="inline-flex h-[34px] items-center gap-1.5 rounded-[8px] border border-slate-200 bg-white px-3 text-[12px] font-medium text-slate-600 transition-all hover:bg-slate-50"
              >
                <Shuffle size={13} /> Shuffle
              </button>
            </div>
          </div>

          {/* Compact Feedback Row */}
          <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Rate:</span>
            {[
              { label: 'Easy', cls: 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100' },
              { label: 'Medium', cls: 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100' },
              { label: 'Hard', cls: 'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100' },
            ].map(({ label, cls }) => (
              <button
                key={label}
                onClick={() => {
                  toast.success(`Marked ${label}`)
                  goToNext()
                }}
                className={`h-[26px] rounded-[6px] border px-2.5 text-[11px] font-semibold transition-all ${cls}`}
              >
                {label}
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
