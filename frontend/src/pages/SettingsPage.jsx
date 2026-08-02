import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bell, Moon, ShieldCheck, SlidersHorizontal, LogOut, Check } from 'lucide-react'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export default function SettingsPage() {
  const { logout } = useAuth()
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  const handleSave = () => {
    toast.success('Settings saved successfully!')
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-4xl space-y-6">
      <Card className="p-6 sm:p-8">
        <h1 className="text-3xl font-bold text-slate-800">Settings</h1>
        <p className="mt-2 text-slate-500">Customize how StudyForge supports your learning workflow.</p>
      </Card>

      <div className="grid gap-5 md:grid-cols-2">
        <Card className="p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Bell size={18} />
              </div>
              <span className="font-medium text-slate-700">Notifications</span>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                notifications ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
              }`}
            >
              {notifications ? 'Enabled' : 'Disabled'}
            </button>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Moon size={18} />
              </div>
              <span className="font-medium text-slate-700">Dark Mode</span>
            </div>
            <button
              onClick={() => {
                setDarkMode(!darkMode)
                toast.success(`Dark mode ${!darkMode ? 'enabled' : 'disabled'}`)
              }}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                darkMode ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
              }`}
            >
              {darkMode ? 'On' : 'Off'}
            </button>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <ShieldCheck size={18} />
              </div>
              <span className="font-medium text-slate-700">Privacy & Security</span>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">Protected</span>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <SlidersHorizontal size={18} />
              </div>
              <span className="font-medium text-slate-700">Study Preferences</span>
            </div>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">Custom</span>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Account Preferences</h2>
            <p className="mt-1 text-sm text-slate-500">Manage your learning experience and personal data.</p>
          </div>
          <Button onClick={handleSave} className="inline-flex items-center gap-2">
            <Check size={16} /> Save Changes
          </Button>
        </div>
      </Card>
    </motion.div>
  )
}
