import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { LogOut, BookOpen, BrainCircuit, FolderOpen, Pencil, X } from 'lucide-react'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import Input from '../components/common/Input'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ConfirmModal from '../components/common/ConfirmModal'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../services/api'

function EditProfileModal({ isOpen, onClose, user }) {
  const [name, setName] = useState(user?.name || '')
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    if (!name.trim()) {
      toast.error('Name cannot be empty.')
      return
    }
    setIsSaving(true)
    try {
      await api.put('/auth/me', { name: name.trim() })
      toast.success('Profile updated.')
      onClose()
    } catch {
      toast.error('Failed to update profile.')
    } finally {
      setIsSaving(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
      <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-700 dark:bg-slate-800">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100">Edit Profile</h3>
          <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 dark:hover:bg-slate-700">
            <X size={16} />
          </button>
        </div>
        <div className="space-y-3">
          <Input
            label="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
          <Input
            label="Email"
            value={user?.email || ''}
            disabled
            className="opacity-60"
          />
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose} size="sm">Cancel</Button>
          <Button onClick={handleSave} size="sm" disabled={isSaving}>
            {isSaving ? <LoadingSpinner size="sm" /> : 'Save Changes'}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
  const [showEditProfile, setShowEditProfile] = useState(false)
  const [decks, setDecks] = useState([])
  const [isLoadingDecks, setIsLoadingDecks] = useState(true)

  useEffect(() => {
    async function fetchDecks() {
      try {
        const response = await api.get('/decks')
        if (response.data.success) setDecks(response.data.decks || [])
      } catch {
        // silent
      } finally {
        setIsLoadingDecks(false)
      }
    }
    fetchDecks()
  }, [])

  const confirmLogout = () => {
    setShowLogoutConfirm(false)
    logout()
    toast.success('Signed out successfully.')
    navigate('/login')
  }

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'SF'

  const totalCards = decks.reduce((acc, d) => acc + (d.flashcards_count || 0), 0)
  const totalQuizzes = decks.reduce((acc, d) => acc + (d.quizzes_count || 0), 0)

  const stats = [
    { label: 'Decks', value: decks.length, icon: FolderOpen, color: 'text-brand-600 dark:text-brand-400' },
    { label: 'Flashcards', value: totalCards, icon: BookOpen, color: 'text-emerald-600 dark:text-emerald-400' },
    { label: 'Quizzes', value: totalQuizzes, icon: BrainCircuit, color: 'text-purple-600 dark:text-purple-400' },
  ]

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl space-y-4">
      <ConfirmModal
        isOpen={showLogoutConfirm}
        title="Sign out"
        message="Are you sure you want to sign out?"
        onConfirm={confirmLogout}
        onCancel={() => setShowLogoutConfirm(false)}
        confirmLabel="Sign out"
      />

      <EditProfileModal
        isOpen={showEditProfile}
        onClose={() => setShowEditProfile(false)}
        user={user}
      />

      {/* Profile Header */}
      <Card className="p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-600 text-lg font-bold text-white">
              {initials}
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-800 dark:text-slate-100">{user?.name || 'StudyForge Learner'}</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">{user?.email || 'N/A'}</p>
              <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">Member #{user?.id || '—'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={() => setShowEditProfile(true)} size="sm">
              <Pencil size={13} /> Edit Profile
            </Button>
            <Button variant="ghost" onClick={() => setShowLogoutConfirm(true)} size="sm">
              <LogOut size={14} /> Sign out
            </Button>
          </div>
        </div>
      </Card>

      {/* Study Overview */}
      <Card className="p-5">
        <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Study Overview</h2>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {stats.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="rounded-lg border border-slate-100 px-3 py-3 text-center dark:border-slate-700">
              <Icon size={16} className={`mx-auto ${color}`} />
              <p className="mt-1.5 text-lg font-bold text-slate-800 dark:text-slate-100">
                {isLoadingDecks ? '—' : value}
              </p>
              <p className="text-[11px] text-slate-400 dark:text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Decks */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Recent Decks</h2>
          {decks.length > 0 && (
            <button onClick={() => navigate('/decks')} className="text-xs font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300">
              View all
            </button>
          )}
        </div>
        {isLoadingDecks ? (
          <div className="py-8 text-center"><LoadingSpinner size="sm" /></div>
        ) : decks.length > 0 ? (
          <div className="space-y-2">
            {decks.slice(0, 4).map((deck) => (
              <div key={deck.id} className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-2.5 dark:border-slate-700">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-700 truncate dark:text-slate-200">{deck.title}</p>
                  <p className="text-xs text-slate-400 dark:text-slate-500">{deck.flashcards_count || 0} cards</p>
                </div>
                <div className="flex items-center gap-1 ml-2">
                   <button onClick={() => navigate(`/decks?deckId=${deck.id}`)} className="rounded-md px-2 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-700">
                    Study
                  </button>
                  <button onClick={() => navigate(`/quiz?deckId=${deck.id}`)} className="rounded-md bg-brand-600 px-2 py-1 text-xs font-medium text-white transition hover:bg-brand-700">
                    Quiz
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400">No study activity yet.</p>
            <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">Create a deck to start building your progress.</p>
             <Button onClick={() => navigate('/study?tab=create')} size="sm" className="mt-3">
              <FolderOpen size={13} /> Create Deck
            </Button>
          </div>
        )}
      </Card>
    </motion.div>
  )
}
