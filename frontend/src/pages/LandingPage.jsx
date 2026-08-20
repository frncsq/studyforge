import { motion } from 'framer-motion'
import { ArrowRight, BookOpenCheck, BrainCircuit, Sparkles } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const features = [
  {
    icon: BrainCircuit,
    title: 'AI Flashcards',
    description: 'Turn notes, lectures, and readings into smart flashcards instantly.',
  },
  {
    icon: BookOpenCheck,
    title: 'Focused Quizzes',
    description: 'Test your understanding with AI-generated questions that adapt to your material.',
  },
  {
    icon: Sparkles,
    title: 'Smarter Recall',
    description: 'Build stronger retention with active recall and structured review.',
  },
]

export default function LandingPage() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-white text-slate-800 dark:bg-slate-900 dark:text-slate-200">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/80 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/80">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600">
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="text-base font-bold text-slate-800 dark:text-slate-100">StudyForge</span>
          </Link>

          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <button
                onClick={() => navigate('/dashboard')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-700"
              >
                Dashboard <ArrowRight size={14} />
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-700"
                >
                  Get started
                </Link>
              </>
            )}
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Study smarter with AI.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-slate-500 leading-relaxed dark:text-slate-400">
              StudyForge transforms your notes into flashcards, quizzes, and structured study materials — so you retain more and learn faster.
            </p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <Link
                to={isAuthenticated ? '/dashboard' : '/register'}
                className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                Get started free <ArrowRight size={16} />
              </Link>
              <button
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Learn more
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-slate-100 bg-slate-50 px-4 py-20 sm:px-6 lg:px-8 dark:border-slate-800 dark:bg-slate-800/50">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">Everything you need to study effectively</h2>
            <p className="mt-3 text-slate-500 dark:text-slate-400">A complete toolkit for focused, efficient learning.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400">
                  <Icon size={20} />
                </div>
                <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">Ready to start?</h2>
          <p className="mt-3 text-slate-500 dark:text-slate-400">Turn your study notes into effective learning materials in seconds.</p>
          <Link
            to={isAuthenticated ? '/dashboard' : '/register'}
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            Start for free <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 px-4 py-6 sm:px-6 lg:px-8 dark:border-slate-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between text-sm text-slate-400 dark:text-slate-500">
          <p>&copy; 2026 StudyForge</p>
          <div className="flex gap-4">
            <Link to="/login" className="transition hover:text-slate-600 dark:hover:text-slate-300">Sign in</Link>
            <Link to="/register" className="transition hover:text-slate-600 dark:hover:text-slate-300">Get started</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
