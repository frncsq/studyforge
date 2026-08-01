import { ArrowRight, BrainCircuit, Clock3, Layers3, Sparkles, Zap } from 'lucide-react'
import Button from '../../components/ui/Button'
import StatCard from '../../components/ui/StatCard'
import { dashboardStats, quickActions, recentActivity, recentDecks } from '../../data/dashboardData'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-[32px] bg-gradient-to-r from-indigo-600 via-blue-500 to-indigo-500 p-6 text-white shadow-[0_30px_60px_rgba(79,70,229,0.28)] sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-indigo-100">Welcome back</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Ava, your study streak is strong.</h1>
          </div>

          <Button variant="secondary" className="w-full rounded-full bg-white/10 px-5 py-3 text-white hover:bg-white/15 sm:w-auto">
            <Sparkles size={16} className="mr-2" /> AI Generate Deck
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} detail={stat.detail} accent={stat.accent} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_0.95fr]">
        <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_20px_40px_rgba(15,23,42,0.04)] sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Recent decks</p>
              <h2 className="mt-2 text-2xl font-bold text-slate-800">Your latest learning sets</h2>
            </div>
            <button className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700">
              View all <ArrowRight size={16} />
            </button>
          </div>

          <div className="space-y-4">
            {recentDecks.map((deck) => (
              <div key={deck.title} className="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">{deck.subject}</p>
                    <h3 className="mt-2 text-xl font-bold text-slate-800">{deck.title}</h3>
                  </div>
                  <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                    {deck.count} cards
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
                  <span className="inline-flex items-center gap-2"><Clock3 size={14} /> {deck.updated}</span>
                  <button className="font-medium text-indigo-600">Open</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_20px_40px_rgba(15,23,42,0.04)] sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">Study Streak</h2>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">+3%</span>
            </div>

            <div className="mt-6 rounded-[22px] bg-gradient-to-br from-emerald-50 to-emerald-100 p-5">
              <div className="flex items-center justify-between text-emerald-700">
                <div className="flex items-center gap-2">
                  <Zap size={18} />
                  <span className="font-semibold">Current streak</span>
                </div>
                <span className="text-2xl font-bold">12 days</span>
              </div>
              <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-emerald-200">
                <div className="h-full w-[78%] rounded-full bg-emerald-500" />
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_20px_40px_rgba(15,23,42,0.04)] sm:p-6">
            <h2 className="text-xl font-bold text-slate-800">Quick Actions</h2>
            <div className="mt-5 grid gap-3">
              {quickActions.map((action, index) => (
                <button
                  key={action}
                  className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-medium transition ${
                    index % 2 === 0 ? 'border-indigo-100 bg-indigo-50 text-indigo-700' : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {index === 0 && <Sparkles size={16} />}
                    {index === 1 && <BrainCircuit size={16} />}
                    {index === 2 && <Layers3 size={16} />}
                    {index === 3 && <Clock3 size={16} />}
                    {action}
                  </span>
                  <ArrowRight size={16} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_20px_40px_rgba(15,23,42,0.04)] sm:p-6">
          <h2 className="text-2xl font-bold text-slate-800">Recent Activity</h2>
          <div className="mt-5 space-y-4">
            {recentActivity.map((item) => (
              <div key={item.title} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                  <Sparkles size={14} />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-800">{item.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{item.time}</p>
                </div>
                <span className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-slate-600 shadow-sm">{item.type}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_20px_40px_rgba(15,23,42,0.04)] sm:p-6">
          <h2 className="text-2xl font-bold text-slate-800">Performance</h2>
          <div className="mt-6 space-y-5">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm text-slate-600">
                <span>Weekly Goal</span>
                <span className="font-semibold text-slate-800">78%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-indigo-500 to-blue-500" />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between text-sm text-slate-600">
                <span>Retention</span>
                <span className="font-semibold text-slate-800">89%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div className="h-full w-[89%] rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
