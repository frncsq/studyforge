import { Bell, Search, LogOut } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

export default function Topbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully.')
    navigate('/login')
  }

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'SF'

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500 shadow-sm w-64 md:w-80">
          <Search size={16} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search decks, flashcards, lessons..."
            className="bg-transparent text-sm text-slate-700 outline-none w-full"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => toast('No new notifications.', { icon: '🔔' })}
            className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 shadow-sm transition hover:bg-slate-50"
            title="Notifications"
          >
            <Bell size={16} />
          </button>

          <Link
            to="/profile"
            className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm transition hover:border-slate-300"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-blue-500 text-xs font-bold text-white">
              {initials}
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-slate-800">{user?.name || 'Learner'}</p>
              <p className="text-xs text-slate-500">{user?.email || 'StudyForge'}</p>
            </div>
          </Link>

          <button
            onClick={handleLogout}
            className="rounded-xl border border-slate-200 bg-white p-2 text-rose-600 shadow-sm transition hover:bg-rose-50"
            title="Logout"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </header>
  )
}
