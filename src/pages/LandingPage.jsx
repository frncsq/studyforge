import { motion } from 'framer-motion'
import { ArrowRight, BrainCircuit, ChartBarBig, Download, Sparkles, GraduationCap, BookOpenCheck } from 'lucide-react'
import Navbar from '../components/common/Navbar'
import Button from '../components/common/Button'
import Card from '../components/common/Card'

const features = [
  {
    icon: BrainCircuit,
    title: 'AI Flashcards',
    description: 'Convert notes into polished study cards in seconds with a focused learning workflow.',
  },
  {
    icon: ChartBarBig,
    title: 'Progress Tracking',
    description: 'Monitor your study rhythm, quiz accuracy, and growth across all modules.',
  },
  {
    icon: BookOpenCheck,
    title: 'Structured Learning',
    description: 'Stay organized with decks, spaced repetition, and smart review sessions.',
  },
]

const stats = [
  { label: 'Active learners', value: '24k+' },
  { label: 'Flashcards generated', value: '1.2M' },
  { label: 'Avg. retention lift', value: '31%' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navbar />

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(79,70,229,0.16),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.12),_transparent_35%)]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3 py-1.5 text-sm font-medium text-indigo-700 shadow-sm">
                <Sparkles size={15} /> AI-powered study, reimagined
              </div>
              <h1 className="max-w-xl text-5xl font-black leading-tight tracking-tight text-slate-800 sm:text-6xl">
                Turn notes into mastery with <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">StudyForge</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
                Build decks, review smarter, and stay consistent with an AI-first study engine designed for modern learners.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button as="a" href="/register" variant="primary" className="gap-2 px-6 py-3 text-base">
                  Start learning <ArrowRight size={18} />
                </Button>
                <Button as="a" href="/login" variant="secondary" className="px-6 py-3 text-base">
                  Login
                </Button>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                    <p className="text-xl font-bold text-slate-800">{stat.value}</p>
                    <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.1 }} className="relative">
              <div className="rounded-[32px] border border-slate-200 bg-white/80 p-5 shadow-2xl shadow-indigo-100 backdrop-blur-sm">
                <div className="rounded-[28px] bg-gradient-to-br from-indigo-600 via-blue-500 to-emerald-400 p-5 text-white shadow-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-indigo-100">Today</p>
                      <h3 className="mt-2 text-2xl font-bold">3 study sessions</h3>
                    </div>
                    <div className="rounded-2xl bg-white/15 p-3 backdrop-blur-sm">
                      <GraduationCap className="h-7 w-7" />
                    </div>
                  </div>

                  <div className="mt-8 space-y-4">
                    <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                      <div className="flex items-center justify-between text-sm">
                        <span>Biology Fundamentals</span>
                        <span>72%</span>
                      </div>
                      <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/20">
                        <div className="h-full w-[72%] rounded-full bg-emerald-300" />
                      </div>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                      <div className="flex items-center justify-between text-sm">
                        <span>Algebra Essentials</span>
                        <span>86%</span>
                      </div>
                      <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/20">
                        <div className="h-full w-[86%] rounded-full bg-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Features</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-800">Everything you need to study smarter</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <motion.div key={title} whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                <Card className="h-full p-7">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="bg-white/70 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-3">
              {['Import notes', 'Generate flashcards', 'Study & repeat'].map((step, index) => (
                <div key={step} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                    0{index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">{step}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Build a study flow that feels natural and efficient, from raw notes to active recall and mastery.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="rounded-[32px] border border-indigo-100 bg-gradient-to-r from-indigo-600 to-blue-500 p-8 text-white shadow-2xl shadow-indigo-200 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-100">Ready to begin?</p>
                <h3 className="mt-3 text-3xl font-bold">Build stronger study habits with AI-powered workflows.</h3>
              </div>
              <Button as="a" href="/register" variant="secondary" className="rounded-xl bg-white px-6 py-3 text-indigo-600 hover:bg-slate-100">
                Create account
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-600 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>© 2026 StudyForge. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#features" className="hover:text-indigo-600">Features</a>
            <a href="#how-it-works" className="hover:text-indigo-600">How it works</a>
            <a href="#pricing" className="hover:text-indigo-600">Pricing</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
