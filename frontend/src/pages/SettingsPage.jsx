import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Bell, ShieldCheck, Palette, BookOpen, Sun, Moon, Monitor, Trash2 } from 'lucide-react'
import Card from '../components/common/Card'
import ConfirmModal from '../components/common/ConfirmModal'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import toast from 'react-hot-toast'

const sections = [
  { id: 'account', label: 'Account', icon: User },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'study', label: 'Study', icon: BookOpen },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'privacy', label: 'Privacy & Security', icon: ShieldCheck },
]

function Toggle({ enabled, onChange }) {
  return (
    <button
      role="switch"
      aria-checked={enabled}
      onClick={onChange}
      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
        enabled ? 'bg-brand-600' : 'bg-slate-200 dark:bg-slate-600'
      }`}
    >
      <span
        className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform ${
          enabled ? 'translate-x-[18px]' : 'translate-x-[3px]'
        }`}
      />
    </button>
  )
}

function ThemeOption({ label, icon: Icon, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1.5 rounded-lg border px-4 py-3 text-xs font-medium transition ${
        active
          ? 'border-brand-600 bg-brand-50 text-brand-700 dark:border-brand-500 dark:bg-brand-900/30 dark:text-brand-400'
          : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:bg-slate-700/50'
      }`}
    >
      <Icon size={18} />
      <span>{label}</span>
    </button>
  )
}

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const { user } = useAuth()
  const [activeSection, setActiveSection] = useState('appearance')
  const [notifications, setNotifications] = useState(true)
  const [studyReminders, setStudyReminders] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const handleDeleteAccount = () => {
    setShowDeleteConfirm(false)
    toast.error('Account deletion is not yet available.')
  }

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-3xl">
      <ConfirmModal
        isOpen={showDeleteConfirm}
        title="Delete Account"
        message="This will permanently delete your account and all associated data. This action cannot be undone."
        onConfirm={handleDeleteAccount}
        onCancel={() => setShowDeleteConfirm(false)}
        confirmLabel="Delete Account"
      />

      <div className="mb-5">
        <h1 className="text-lg font-bold text-slate-800 dark:text-slate-100">Settings</h1>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">Customize your StudyForge experience.</p>
      </div>

      <div className="flex gap-5">
        {/* Sidebar nav (desktop) */}
        <div className="hidden w-48 shrink-0 sm:block">
          <nav className="space-y-0.5">
            {sections.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveSection(id)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  activeSection === id
                    ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </nav>
        </div>

        {/* Mobile section tabs */}
        <div className="flex gap-1 overflow-x-auto sm:hidden">
          {sections.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActiveSection(id)}
              className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                activeSection === id
                  ? 'bg-brand-600 text-white'
                  : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="min-w-0 flex-1">
          {/* Account */}
          {activeSection === 'account' && (
            <Card className="p-5">
              <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Account</h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Manage your account information.</p>
              <div className="mt-4 space-y-3">
                {[
                  { label: 'Name', value: user?.name || '—' },
                  { label: 'Email', value: user?.email || '—' },
                  { label: 'User ID', value: user?.id || '—' },
                ].map(({ label, value }) => (
                  <div key={label} className="rounded-lg border border-slate-100 px-4 py-3 dark:border-slate-700">
                    <p className="text-xs font-medium text-slate-400 dark:text-slate-500">{label}</p>
                    <p className="mt-0.5 text-sm text-slate-700 dark:text-slate-200">{value}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Appearance */}
          {activeSection === 'appearance' && (
            <Card className="p-5">
              <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Appearance</h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Choose how StudyForge looks.</p>

              <div className="mt-4">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">Theme</p>
                <div className="grid grid-cols-3 gap-3">
                  <ThemeOption label="Light" icon={Sun} active={theme === 'light'} onClick={() => setTheme('light')} />
                  <ThemeOption label="Dark" icon={Moon} active={theme === 'dark'} onClick={() => setTheme('dark')} />
                  <ThemeOption label="System" icon={Monitor} active={theme === 'system'} onClick={() => setTheme('system')} />
                </div>
                <p className="mt-3 text-[11px] text-slate-400 dark:text-slate-500">
                  {theme === 'system' ? 'Follows your operating system preference.' : `Using ${theme} theme.`}
                </p>
              </div>
            </Card>
          )}

          {/* Study */}
          {activeSection === 'study' && (
            <Card className="p-5">
              <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Study Preferences</h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Configure your study experience.</p>
              <div className="mt-4 space-y-3">
                <div className="rounded-lg border border-slate-100 px-4 py-3 dark:border-slate-700">
                  <p className="text-xs font-medium text-slate-400 dark:text-slate-500">Default Quiz Count</p>
                  <p className="mt-0.5 text-sm text-slate-700 dark:text-slate-200">10 questions</p>
                </div>
                <div className="rounded-lg border border-slate-100 px-4 py-3 dark:border-slate-700">
                  <p className="text-xs font-medium text-slate-400 dark:text-slate-500">Difficulty Mode</p>
                  <p className="mt-0.5 text-sm text-slate-700 dark:text-slate-200">Hard (timed)</p>
                </div>
              </div>
            </Card>
          )}

          {/* Notifications */}
          {activeSection === 'notifications' && (
            <Card className="p-5">
              <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Notifications</h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Control what notifications you receive.</p>
              <div className="mt-4 space-y-3">
                {[
                  { label: 'General notifications', desc: 'Receive updates about your account.', enabled: notifications, onChange: () => setNotifications(!notifications) },
                  { label: 'Study reminders', desc: 'Get reminders to maintain your study routine.', enabled: studyReminders, onChange: () => setStudyReminders(!studyReminders) },
                ].map(({ label, desc, enabled, onChange }) => (
                  <div key={label} className="flex items-center justify-between rounded-lg border border-slate-100 px-4 py-3 dark:border-slate-700">
                    <div className="min-w-0 flex-1 mr-4">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</p>
                      <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">{desc}</p>
                    </div>
                    <Toggle enabled={enabled} onChange={onChange} />
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Privacy */}
          {activeSection === 'privacy' && (
            <div className="space-y-4">
              <Card className="p-5">
                <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Privacy & Security</h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Manage your security settings.</p>
                <div className="mt-4 space-y-3">
                  <div className="rounded-lg border border-slate-100 px-4 py-3 dark:border-slate-700">
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Password</p>
                    <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">Last changed: Unknown</p>
                  </div>
                  <div className="rounded-lg border border-slate-100 px-4 py-3 dark:border-slate-700">
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Active Sessions</p>
                    <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">This browser session</p>
                  </div>
                </div>
              </Card>

              <Card className="p-5">
                <h2 className="text-sm font-semibold text-rose-600 dark:text-rose-400">Danger Zone</h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Irreversible actions.</p>
                <div className="mt-4 rounded-lg border border-rose-200 px-4 py-3 dark:border-rose-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Delete Account</p>
                      <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">Permanently delete your account and all data.</p>
                    </div>
                    <button
                      onClick={() => setShowDeleteConfirm(true)}
                      className="shrink-0 rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-medium text-rose-600 transition hover:bg-rose-50 dark:border-rose-800 dark:text-rose-400 dark:hover:bg-rose-900/20"
                    >
                      <Trash2 size={13} className="inline-block mr-1" />
                      Delete
                    </button>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
