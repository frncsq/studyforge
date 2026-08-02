import { NavLink, useNavigate } from 'react-router-dom'
import {
  BookOpen,
  BrainCircuit,
  FolderOpen,
  LayoutDashboard,
  LogOut,
  Settings,
  Sparkles,
  User,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

const items = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Decks', to: '/decks', icon: FolderOpen },
  { label: 'Study Mode', to: '/study', icon: BookOpen },
  { label: 'Quiz Mode', to: '/quiz', icon: BrainCircuit },
  { label: 'Profile', to: '/profile', icon: User },
  { label: 'Settings', to: '/settings', icon: Settings },
]

export default function Sidebar() {
  const { logout, user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully.')
    navigate('/login')
  }

  return (
    <aside className="hidden w-72 flex-col justify-between border-r border-slate-200 bg-white/80 p-5 backdrop-blur-xl lg:flex">
      <div>
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-500 shadow-lg shadow-indigo-200">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-800">StudyForge</p>
            <p className="text-xs text-slate-500">AI learning workspace</p>
          </div>
        </div>

        <nav className="space-y-2">
          {items.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-8 rounded-3xl bg-gradient-to-br from-indigo-600 via-blue-500 to-emerald-500 p-5 text-white shadow-xl shadow-indigo-200">
          <p className="text-xs uppercase tracking-[0.2em] text-indigo-100">Study Streak</p>
          <p className="mt-2 text-3xl font-bold">12 days</p>
          <p className="mt-2 text-sm text-indigo-100">Keep your momentum strong!</p>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
        >
          <LogOut size={18} />
          Logout ({user?.name ? user.name.split(' ')[0] : 'Account'})
        </button>
      </div>
    </aside>
  )
}
