import { motion } from 'framer-motion'
import { Mail, MapPin, Trophy, UserRound, LogOut, Sparkles, Folder, CheckCircle } from 'lucide-react'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function ProfilePage() {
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
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-5xl space-y-6">
      <Card className="p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-gradient-to-br from-indigo-600 to-blue-500 text-3xl font-bold text-white shadow-xl shadow-indigo-200">
              {initials}
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Profile</p>
              <h1 className="mt-1 text-3xl font-bold text-slate-800">{user?.name || 'StudyForge Learner'}</h1>
              <p className="mt-1 text-slate-500">Advanced Learner & AI Explorer</p>
            </div>
          </div>

          <Button variant="secondary" onClick={handleLogout} className="inline-flex items-center gap-2 text-rose-600 hover:bg-rose-50">
            <LogOut size={16} /> Logout
          </Button>
        </div>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-xl font-bold text-slate-800">Account Details</h2>
          <div className="mt-5 space-y-4 text-sm text-slate-600">
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-indigo-600" />
              <span>Email: <strong>{user?.email || 'N/A'}</strong></span>
            </div>
            <div className="flex items-center gap-3">
              <UserRound size={18} className="text-indigo-600" />
              <span>Member ID: <strong>#{user?.id || '101'}</strong></span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-indigo-600" />
              <span>Status: <strong className="text-emerald-600">Active Account</strong></span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold text-slate-800">Learning Milestones</h2>
          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between rounded-2xl bg-emerald-50 px-4 py-3">
              <div className="flex items-center gap-3 text-slate-700">
                <Trophy size={18} className="text-emerald-600" /> Current Streak
              </div>
              <span className="font-bold text-emerald-700">12 Days</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-indigo-50 px-4 py-3">
              <div className="flex items-center gap-3 text-slate-700">
                <Sparkles size={18} className="text-indigo-600" /> Total Decks
              </div>
              <span className="font-bold text-indigo-700">{user?.stats?.totalDecks || 1} Decks</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-blue-50 px-4 py-3">
              <div className="flex items-center gap-3 text-slate-700">
                <CheckCircle size={18} className="text-blue-600" /> Quiz Accuracy
              </div>
              <span className="font-bold text-blue-700">89%</span>
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  )
}
