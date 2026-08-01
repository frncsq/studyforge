import { Bell, Search, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Topbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500 shadow-sm">
          <Search size={16} className="text-slate-400" />
          <span>Search decks, lessons, and notes</span>
        </div>

        <div className="flex items-center gap-3">
          <button className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 shadow-sm transition hover:bg-slate-50">
            <Bell size={16} />
          </button>
          <Link to="/profile" className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-blue-500 text-sm font-bold text-white">
              AT
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-slate-800">Ava</p>
              <p className="text-xs text-slate-500">Advanced Learner</p>
            </div>
          </Link>
        </div>
      </div>
    </header>
  )
}
