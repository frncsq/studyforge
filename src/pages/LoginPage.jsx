import { motion } from 'framer-motion'
import { ArrowRight, Mail, Lock, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import Input from '../components/common/Input'

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50 to-blue-50 p-4">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md rounded-[32px] border border-slate-200 bg-white/85 p-8 shadow-2xl shadow-indigo-100 backdrop-blur-sm">
        <div className="mb-8 flex items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-500 shadow-lg shadow-indigo-200">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
        </div>

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-800">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-500">Log in to continue your study streak.</p>
        </div>

        <form className="space-y-5">
          <Input label="Email" id="email" type="email" placeholder="you@example.com" icon={<Mail size={16} />} />
          <Input label="Password" id="password" type="password" placeholder="••••••••" icon={<Lock size={16} />} />

          <div className="flex items-center justify-between text-sm">
            <label className="inline-flex items-center gap-2 text-slate-600">
              <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
              Remember me
            </label>
            <a href="#" className="font-medium text-indigo-600">Forgot password?</a>
          </div>

          <Button as={Link} to="/dashboard" variant="primary" className="w-full justify-center gap-2 py-3 text-base">
            Log in <ArrowRight size={18} />
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Don’t have an account? <Link to="/register" className="font-semibold text-indigo-600">Create one</Link>
        </p>
      </motion.div>
    </div>
  )
}
