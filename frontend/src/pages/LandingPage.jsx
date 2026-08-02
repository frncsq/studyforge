import { motion } from 'framer-motion'
import { ArrowRight, BookOpenCheck, BrainCircuit, ChevronRight, Play, Sparkles, Star } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const featureCards = [
  {
    icon: BrainCircuit,
    title: 'AI Flashcards',
    description: 'Turn notes, lectures, and reading material into smart flashcards instantly.',
  },
  {
    icon: BookOpenCheck,
    title: 'Focused Study Paths',
    description: 'Create personalized review plans that adapt to your pace and learning goals.',
  },
  {
    icon: Sparkles,
    title: 'Smarter Recall',
    description: 'Build stronger retention with active recall and spaced repetition patterns.',
  },
]

const testimonials = [
  {
    name: 'Maya R.',
    role: 'Medical Student',
    quote: 'StudyForge replaced my messy note system with a clear, guided revision workflow. My retention improved within weeks.',
  },
  {
    name: 'Jordan P.',
    role: 'Engineering Student',
    quote: 'It feels like having a study coach in my browser. The flashcards are fast, clear, and extremely effective.',
  },
  {
    name: 'Sophia L.',
    role: 'Exam Prep',
    quote: 'The AI-generated quizzes and summaries help me stay consistent without burning out. It is calm, focused, and useful.',
  },
]

export default function LandingPage() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const scrollToFeatures = () => {
    const section = document.getElementById('features-section')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-40 border-b border-white/60 bg-slate-50/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-blue-500 to-emerald-400 shadow-lg shadow-indigo-200">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-lg font-bold text-slate-800">StudyForge</p>
            </div>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <button onClick={scrollToFeatures} className="text-sm font-medium text-slate-600 transition hover:text-indigo-600">
              Features
            </button>
            <button onClick={scrollToFeatures} className="text-sm font-medium text-slate-600 transition hover:text-indigo-600">
              For Students
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('testimonials-section')
                if (el) el.scrollIntoView({ behavior: 'smooth' })
              }}
              className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
            >
              Testimonials
            </button>
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <button
                onClick={() => navigate('/dashboard')}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:scale-[1.02]"
              >
                Go to Dashboard <ArrowRight size={16} />
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 sm:inline-flex"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:scale-[1.02]"
                >
                  Get Started <ArrowRight size={16} />
                </Link>
              </>
            )}
          </div>
        </nav>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(79,70,229,0.18),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.12),_transparent_35%)]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3 py-1.5 text-sm font-medium text-indigo-700 shadow-sm backdrop-blur-sm">
                <Sparkles size={15} /> AI-powered learning for every subject
              </div>

              <h1 className="max-w-xl text-5xl font-black leading-[1.05] tracking-[-0.06em] text-slate-900 sm:text-6xl">
                Study smarter with an AI partner built for momentum.
              </h1>

              <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
                StudyForge transforms your notes into flashcards, quizzes, and structured revision plans so you stay focused, retain more, and learn faster.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  to={isAuthenticated ? '/dashboard' : '/register'}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 px-6 py-3.5 text-base font-semibold text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-0.5 hover:shadow-indigo-300"
                >
                  Get Started <ArrowRight size={18} />
                </Link>
                <button
                  onClick={scrollToFeatures}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/85 px-6 py-3.5 text-base font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
                >
                  <Play size={16} /> Learn More
                </button>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4 text-sm text-slate-500">
                <div className="flex -space-x-2">
                  {['A', 'M', 'J'].map((letter, index) => (
                    <div
                      key={letter}
                      className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white ${
                        index === 0 ? 'bg-indigo-500' : index === 1 ? 'bg-emerald-500' : 'bg-blue-500'
                      }`}
                    >
                      {letter}
                    </div>
                  ))}
                </div>
                <span>Trusted by 24,000+ learners</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative"
            >
              <div className="rounded-[32px] border border-white/40 bg-white/60 p-4 shadow-[0_30px_90px_rgba(79,70,229,0.12)] backdrop-blur-xl">
                <div className="rounded-[28px] bg-gradient-to-br from-indigo-600 via-blue-500 to-emerald-400 p-5 text-white shadow-2xl shadow-indigo-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-indigo-100">Today</p>
                      <h3 className="mt-2 text-2xl font-bold">3 study sessions</h3>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-sm">
                      <BrainCircuit className="h-6 w-6" />
                    </div>
                  </div>

                  <div className="mt-8 space-y-4">
                    <div className="rounded-2xl bg-white/12 p-4 backdrop-blur-sm">
                      <div className="flex items-center justify-between text-sm">
                        <span>Biology Basics</span>
                        <span>72%</span>
                      </div>
                      <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/20">
                        <div className="h-full w-[72%] rounded-full bg-emerald-300" />
                      </div>
                    </div>
                    <div className="rounded-2xl bg-white/12 p-4 backdrop-blur-sm">
                      <div className="flex items-center justify-between text-sm">
                        <span>Algebra Review</span>
                        <span>86%</span>
                      </div>
                      <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/20">
                        <div className="h-full w-[86%] rounded-full bg-white" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                    <p className="text-xs text-slate-500">AI quizzed</p>
                    <p className="mt-2 text-2xl font-bold text-slate-800">42</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                    <p className="text-xs text-slate-500">Retention</p>
                    <p className="mt-2 text-2xl font-bold text-slate-800">89%</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="features-section" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-indigo-600">Why students choose StudyForge</p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">A calmer, smarter way to learn</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featureCards.map(({ icon: Icon, title, description }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <div className="h-full rounded-[28px] border border-slate-200 bg-white/80 p-6 shadow-[0_20px_40px_rgba(15,23,42,0.05)] backdrop-blur-sm transition hover:shadow-xl hover:shadow-indigo-100">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="testimonials-section" className="bg-white/80 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-indigo-600">Testimonials</p>
              <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">Loved by students and lifelong learners</h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {testimonials.map((item) => (
                <div key={item.name} className="rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-md shadow-slate-200/60">
                  <div className="mb-4 flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-base leading-8 text-slate-600">“{item.quote}”</p>
                  <div className="mt-6 border-t border-slate-200 pt-4">
                    <p className="font-semibold text-slate-800">{item.name}</p>
                    <p className="text-sm text-slate-500">{item.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
          <div className="rounded-[32px] border border-indigo-100 bg-gradient-to-r from-indigo-600 via-blue-500 to-emerald-500 p-8 text-white shadow-2xl shadow-indigo-200 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-100">Ready to begin?</p>
                <h3 className="mt-3 text-3xl font-bold sm:text-4xl">Turn every study session into real progress.</h3>
              </div>

              <Link
                to={isAuthenticated ? '/dashboard' : '/register'}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-base font-semibold text-indigo-700 shadow-lg transition hover:scale-[1.02]"
              >
                Start for free <ChevronRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-600 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>© 2026 StudyForge. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button onClick={scrollToFeatures} className="transition hover:text-indigo-600">
              Features
            </button>
            <Link to="/register" className="transition hover:text-indigo-600">
              Get Started
            </Link>
            <Link to="/login" className="transition hover:text-indigo-600">
              Login
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
