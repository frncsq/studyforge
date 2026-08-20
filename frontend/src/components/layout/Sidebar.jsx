import { useState, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  BookOpen,
  BrainCircuit,
  FolderOpen,
  LayoutDashboard,
  LogOut,
  Settings,
  Sparkles,
  X,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import ConfirmModal from '../common/ConfirmModal'
import toast from 'react-hot-toast'

const mainNav = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Study', to: '/study', icon: BookOpen },
  { label: 'Flashcards', to: '/decks', icon: FolderOpen },
  { label: 'Quizzes', to: '/quiz', icon: BrainCircuit },
]

const bottomNav = [
  { label: 'Settings', to: '/settings', icon: Settings },
]

export default function Sidebar({ isMobileOpen, onCloseMobile }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const [isCollapsed, setIsCollapsed] = useState(() => {
    const saved = localStorage.getItem('studyforge_sidebar_collapsed')
    return saved === 'true'
  })
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)

  const toggleCollapse = () => {
    setIsCollapsed((prev) => {
      const next = !prev
      localStorage.setItem('studyforge_sidebar_collapsed', String(next))
      return next
    })
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault()
        toggleCollapse()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleLogout = () => {
    setShowLogoutConfirm(true)
  }

  const confirmLogout = () => {
    setShowLogoutConfirm(false)
    logout()
    toast.success('Signed out successfully.')
    navigate('/login')
  }

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'SF'

  const NavItem = ({ item, collapsed }) => (
    <NavLink
      to={item.to}
      onClick={onCloseMobile}
      className={({ isActive }) =>
        `group relative flex items-center gap-3 rounded-lg text-sm font-medium transition-colors duration-150 ${
          collapsed ? 'justify-center px-2 py-2.5' : 'px-3 py-2'
        } ${
          isActive
            ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400'
            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-700/50 dark:hover:text-slate-200'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <item.icon
            size={18}
            className={`shrink-0 ${isActive ? 'text-brand-600 dark:text-brand-400' : 'text-slate-400 group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300'}`}
          />
          {!collapsed && <span className="truncate">{item.label}</span>}
          {collapsed && (
            <div className="pointer-events-none absolute left-full z-50 ml-2 invisible opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
              <div className="rounded-md bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white shadow-lg whitespace-nowrap dark:bg-slate-700">
                {item.label}
              </div>
            </div>
          )}
        </>
      )}
    </NavLink>
  )

  const navContent = (collapsed) => (
    <div className="flex flex-1 flex-col justify-between px-2.5 py-3">
      <div className="space-y-5">
        <div className="space-y-0.5">
          {mainNav.map((item) => (
            <NavItem key={item.to} item={item} collapsed={collapsed} />
          ))}
        </div>
        <div className="space-y-0.5">
          {!collapsed && (
            <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Account
            </p>
          )}
          {bottomNav.map((item) => (
            <NavItem key={item.to} item={item} collapsed={collapsed} />
          ))}
        </div>
      </div>

      {/* User section */}
      <div className="border-t border-slate-100 pt-3 dark:border-slate-700">
        {collapsed ? (
          <div className="group relative flex justify-center">
            <NavLink
              to="/profile"
              onClick={onCloseMobile}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white transition hover:ring-2 hover:ring-brand-200 dark:hover:ring-brand-500"
            >
              {initials}
            </NavLink>
            <div className="pointer-events-none absolute left-full bottom-0 z-50 ml-2 invisible opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
              <div className="rounded-lg bg-slate-900 p-3 text-xs text-white shadow-xl min-w-[160px] dark:bg-slate-700">
                <p className="font-medium">{user?.name || 'Learner'}</p>
                <p className="mt-0.5 text-slate-400 truncate">{user?.email || 'Student'}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2.5 rounded-lg px-2 py-1.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-slate-800 dark:text-slate-200">{user?.name || 'Learner'}</p>
              <p className="truncate text-[11px] text-slate-400 dark:text-slate-500">{user?.email || 'Student'}</p>
            </div>
            <button
              onClick={handleLogout}
              className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-rose-600 dark:text-slate-500 dark:hover:bg-slate-700 dark:hover:text-rose-400"
              title="Logout"
            >
              <LogOut size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <>
      <ConfirmModal
        isOpen={showLogoutConfirm}
        title="Sign out"
        message="Are you sure you want to sign out?"
        onConfirm={confirmLogout}
        onCancel={() => setShowLogoutConfirm(false)}
        confirmLabel="Sign out"
      />

      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/20 lg:hidden"
        />
      )}

      {/* Mobile drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[240px] flex-col border-r border-slate-200 bg-white transition-transform duration-200 dark:border-slate-700 dark:bg-slate-900 lg:hidden ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-14 items-center justify-between border-b border-slate-100 px-4 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-600">
              <Sparkles size={14} className="text-white" />
            </div>
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">StudyForge</span>
          </div>
          <button
            onClick={onCloseMobile}
            className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:text-slate-500 dark:hover:bg-slate-700 dark:hover:text-slate-300"
          >
            <X size={16} />
          </button>
        </div>
        {navContent(false)}
      </aside>

      {/* Desktop sidebar */}
      <aside
        className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r border-slate-200 bg-white transition-all duration-200 dark:border-slate-700 dark:bg-slate-900 lg:flex ${
          isCollapsed ? 'w-[64px]' : 'w-[220px]'
        }`}
      >
        {/* Logo / collapse trigger */}
        <div className="flex h-14 items-center border-b border-slate-100 px-3 dark:border-slate-700">
          <button
            onClick={toggleCollapse}
            className={`group/logo flex items-center gap-2 rounded-lg p-1 transition hover:bg-slate-50 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 dark:focus-visible:ring-brand-500 ${
              isCollapsed ? 'justify-center -ml-1' : '-ml-1'
            }`}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={isCollapsed ? 'Expand sidebar (Ctrl+B)' : 'Collapse sidebar (Ctrl+B)'}
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-600 transition group-hover/logo:shadow-sm">
              <Sparkles size={14} className="text-white" />
            </div>
            {!isCollapsed && (
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">StudyForge</span>
            )}
          </button>
        </div>

        {navContent(isCollapsed)}
      </aside>
    </>
  )
}
