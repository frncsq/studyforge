import { Link, NavLink } from 'react-router-dom'
import { Menu, Sparkles } from 'lucide-react'
import Button from './Button'

const navItems = [
  { label: 'Features', to: '#features' },
  { label: 'How it works', to: '#how-it-works' },
  { label: 'Pricing', to: '#pricing' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-slate-50/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-500 shadow-lg shadow-indigo-200">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-lg font-bold text-slate-800">StudyForge</p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a key={item.label} href={item.to} className="text-sm font-medium text-slate-600 transition hover:text-indigo-600">
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <NavLink to="/login" className="text-sm font-semibold text-slate-700 transition hover:text-indigo-600">
            Login
          </NavLink>
          <Button as={NavLink} to="/register" variant="primary">
            Get Started
          </Button>
        </div>

        <button className="rounded-xl border border-slate-200 bg-white p-2 shadow-sm md:hidden">
          <Menu className="h-5 w-5 text-slate-700" />
        </button>
      </nav>
    </header>
  )
}
