import { Menu } from 'lucide-react'

export default function Topbar({ onOpenMobile }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/80">
      <div className="flex h-14 items-center px-4 sm:px-6">
        <button
          onClick={onOpenMobile}
          className="mr-3 rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:text-slate-500 dark:hover:bg-slate-700 dark:hover:text-slate-300 lg:hidden"
          title="Open Menu"
        >
          <Menu size={18} />
        </button>
        <div className="flex-1" />
      </div>
    </header>
  )
}
