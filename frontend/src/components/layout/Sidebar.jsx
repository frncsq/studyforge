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
  User,
  X,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

const navGroups = [
  {
    header: 'Main',
    items: [
      { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
      { label: 'Decks', to: '/decks', icon: FolderOpen },
      { label: 'Study Mode', to: '/study', icon: BookOpen },
      { label: 'Quiz Mode', to: '/quiz', icon: BrainCircuit },
    ],
  },
  {
    header: 'Account',
    items: [
      { label: 'Profile', to: '/profile', icon: User },
      { label: 'Settings', to: '/settings', icon: Settings },
    ],
  },
]

export default function Sidebar({ isMobileOpen, onCloseMobile }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  // Persistent collapse state in localStorage
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const saved = localStorage.getItem('studyforge_sidebar_collapsed')
    return saved === 'true'
  })

  const toggleCollapse = () => {
    setIsCollapsed((prev) => {
      const next = !prev
      localStorage.setItem('studyforge_sidebar_collapsed', String(next))
      return next
    })
  }

  // Keyboard shortcut Ctrl+B / Cmd+B to toggle collapse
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

  // Render navigation list
  const renderNavList = (collapsedMode) => (
    <div className="space-y-5 px-3">
      {navGroups.map((group, groupIdx) => (
        <div key={groupIdx} className="space-y-1">
          {/* Section Header */}
          {!collapsedMode && group.header && (
            <p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
              {group.header}
            </p>
          )}
          {/* Section Items */}
          <div className="space-y-1">
            {group.items.map(({ label, to, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  `group relative flex h-[44px] items-center rounded-[10px] text-sm font-medium transition-all duration-200 ease-in-out ${
                    collapsedMode ? 'justify-center px-0' : 'px-3 gap-3'
                  } ${
                    isActive
                      ? 'bg-[#EFF6FF] text-[#111827] font-semibold before:absolute before:left-0 before:top-2 before:bottom-2 before:w-1 before:rounded-r-full before:bg-[#2563EB]'
                      : 'text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] hover:-translate-y-[0.5px]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      size={18}
                      className={`shrink-0 transition-colors ${
                        isActive ? 'text-[#2563EB]' : 'text-[#6B7280] group-hover:text-[#111827]'
                      }`}
                    />
                    {!collapsedMode && (
                      <span className="truncate">{label}</span>
                    )}

                    {/* Tooltip for collapsed mode */}
                    {collapsedMode && (
                      <div className="pointer-events-none absolute left-full ml-3.5 z-50 invisible opacity-0 transition-all duration-150 ease-in-out group-hover:visible group-hover:opacity-100">
                        <div className="relative rounded-md bg-[#111827] px-2.5 py-1.5 text-xs font-medium text-white shadow-xl whitespace-nowrap before:absolute before:right-full before:top-1/2 before:-translate-y-1/2 before:border-4 before:border-transparent before:border-r-[#111827]">
                          {label}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </div>
      ))}
    </div>
  )

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm transition-opacity lg:hidden"
        />
      )}

      {/* Mobile Drawer (Slide-in) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col justify-between border-r border-[#E5E7EB] bg-[#FFFFFF] shadow-2xl transition-transform duration-300 ease-in-out lg:hidden w-[240px] ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Header */}
          <div className="flex h-16 items-center justify-between px-4 border-b border-[#E5E7EB]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md">
                <Sparkles size={16} />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-[#111827] leading-tight">StudyForge</span>
                <span className="text-[10px] font-medium text-[#6B7280]">AI Workspace</span>
              </div>
            </div>
            <button
              onClick={onCloseMobile}
              className="rounded-lg p-1.5 text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] transition-colors"
              title="Close Menu"
            >
              <X size={18} />
            </button>
          </div>

          {/* Nav Items */}
          <div className="py-4">{renderNavList(false)}</div>
        </div>

        {/* Footer User Profile */}
        <div className="border-t border-[#E5E7EB] p-3">
          <div className="flex items-center justify-between gap-2 rounded-xl bg-[#F3F4F6]/70 p-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-xs font-bold text-white shadow-sm">
                {initials}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="truncate text-xs font-semibold text-[#111827]">
                  {user?.name || 'Learner'}
                </span>
                <span className="truncate text-[10px] text-[#6B7280]">
                  {user?.email || 'Student'}
                </span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="rounded-lg p-1.5 text-[#6B7280] hover:bg-rose-50 hover:text-rose-600 transition-colors shrink-0"
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Desktop Sidebar (Collapsible) */}
      <aside
        className={`sticky top-0 hidden h-screen shrink-0 flex-col justify-between border-r border-[#E5E7EB] bg-[#FFFFFF] transition-all duration-250 ease-in-out lg:flex z-30 ${
          isCollapsed ? 'w-[72px]' : 'w-[240px]'
        }`}
      >
        <div>
          {/* Header */}
          <div
            className={`flex h-16 items-center border-b border-[#E5E7EB] px-3 ${
              isCollapsed ? 'justify-center' : 'px-4'
            }`}
          >
            <button
              onClick={toggleCollapse}
              className="flex items-center gap-2.5 min-w-0 overflow-hidden text-left rounded-xl p-1 -ml-1 transition-all hover:bg-[#F3F4F6] focus:outline-none"
              title={isCollapsed ? 'Expand Sidebar (Ctrl+B)' : 'Collapse Sidebar (Ctrl+B)'}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md transition-transform hover:scale-105">
                <Sparkles size={16} />
              </div>
              {!isCollapsed && (
                <div className="flex flex-col min-w-0">
                  <span className="truncate text-sm font-bold text-[#111827] leading-tight">
                    StudyForge
                  </span>
                  <span className="truncate text-[10px] font-medium text-[#6B7280]">
                    AI Workspace
                  </span>
                </div>
              )}
            </button>
          </div>

          {/* Navigation Items */}
          <div className="py-4">{renderNavList(isCollapsed)}</div>
        </div>

        {/* Footer User Profile & Actions */}
        <div className="border-t border-[#E5E7EB] p-3">
          {isCollapsed ? (
            <div className="group relative flex justify-center">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-xs font-bold text-white shadow-sm cursor-pointer">
                {initials}
              </div>

              {/* Collapsed Footer Tooltip */}
              <div className="pointer-events-none absolute left-full ml-3.5 bottom-0 z-50 invisible opacity-0 transition-all duration-150 ease-in-out group-hover:visible group-hover:opacity-100">
                <div className="relative rounded-lg bg-[#111827] p-3 text-xs text-white shadow-xl min-w-[160px] before:absolute before:right-full before:bottom-3 before:border-4 before:border-transparent before:border-r-[#111827]">
                  <p className="font-semibold text-white">{user?.name || 'Learner'}</p>
                  <p className="text-[11px] text-slate-400 truncate">{user?.email || 'Student'}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2 rounded-xl bg-[#F3F4F6]/70 p-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-xs font-bold text-white shadow-sm">
                  {initials}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="truncate text-xs font-semibold text-[#111827]">
                    {user?.name || 'Learner'}
                  </span>
                  <span className="truncate text-[10px] text-[#6B7280]">
                    {user?.email || 'Student'}
                  </span>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="rounded-lg p-1.5 text-[#6B7280] hover:bg-rose-50 hover:text-rose-600 transition-colors shrink-0"
                title="Logout"
              >
                <LogOut size={16} />
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  )
}
