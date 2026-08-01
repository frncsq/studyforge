import { motion } from 'framer-motion'
import { Mail, MapPin, Trophy, UserRound } from 'lucide-react'
import Card from '../components/common/Card'
import { profileData } from '../data/dummyData'

export default function ProfilePage() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-5xl space-y-6">
      <Card className="p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-gradient-to-br from-indigo-600 to-blue-500 text-3xl font-bold text-white shadow-xl shadow-indigo-200">
            AT
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Profile</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-800">{profileData.name}</h1>
            <p className="mt-1 text-slate-500">{profileData.level}</p>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-xl font-bold text-slate-800">Overview</h2>
          <div className="mt-5 space-y-4 text-sm text-slate-600">
            <div className="flex items-center gap-3"><Mail size={16} className="text-indigo-600" /> {profileData.email}</div>
            <div className="flex items-center gap-3"><UserRound size={16} className="text-indigo-600" /> Focus: {profileData.focus}</div>
            <div className="flex items-center gap-3"><MapPin size={16} className="text-indigo-600" /> Joined {profileData.joined}</div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold text-slate-800">Achievements</h2>
          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between rounded-2xl bg-emerald-50 px-4 py-3">
              <div className="flex items-center gap-3 text-slate-700"><Trophy size={18} className="text-emerald-600" /> Weekly streak</div>
              <span className="font-bold text-emerald-700">12 days</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-indigo-50 px-4 py-3">
              <div className="flex items-center gap-3 text-slate-700"><Trophy size={18} className="text-indigo-600" /> Quiz mastery</div>
              <span className="font-bold text-indigo-700">89%</span>
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  )
}
