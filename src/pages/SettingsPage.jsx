import { motion } from 'framer-motion'
import { Bell, Moon, ShieldCheck, SlidersHorizontal } from 'lucide-react'
import Card from '../components/common/Card'
import Button from '../components/common/Button'

const settings = [
  { icon: Bell, label: 'Notifications', value: 'Enabled' },
  { icon: Moon, label: 'Dark mode', value: 'Off' },
  { icon: ShieldCheck, label: 'Privacy', value: 'Protected' },
  { icon: SlidersHorizontal, label: 'Study preferences', value: 'Custom' },
]

export default function SettingsPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-4xl space-y-6">
      <Card className="p-6 sm:p-8">
        <h1 className="text-3xl font-bold text-slate-800">Settings</h1>
        <p className="mt-2 text-slate-500">Customize how StudyForge supports your learning workflow.</p>
      </Card>

      <div className="grid gap-5 md:grid-cols-2">
        {settings.map(({ icon: Icon, label, value }) => (
          <Card key={label} className="p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Icon size={18} />
                </div>
                <span className="font-medium text-slate-700">{label}</span>
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{value}</span>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Account preferences</h2>
            <p className="mt-1 text-sm text-slate-500">Manage your learning experience and personal data.</p>
          </div>
          <Button variant="primary">Save changes</Button>
        </div>
      </Card>
    </motion.div>
  )
}
