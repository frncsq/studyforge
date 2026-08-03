import { Bell, Menu, Search } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Topbar({ onOpenMobile }) {
  return (
    <header className="sticky top-0 z-20 border-b border-[#E5E7EB] bg-white/80 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          {/* Mobile Menu Button */}
          <button
            onClick={onOpenMobile}
            className="rounded-lg border border-[#E5E7EB] bg-white p-2 text-[#6B7280] shadow-sm transition hover:bg-[#F3F4F6] hover:text-[#111827] lg:hidden"
            title="Open Menu"
          >
            <Menu size={18} />
          </button>

          {/* Search Box */}
          <div className="flex items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#F3F4F6]/60 px-3 py-2 text-sm text-[#6B7280] shadow-xs w-56 sm:w-72 md:w-80 transition-all focus-within:border-blue-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100">
            <Search size={16} className="text-[#6B7280] shrink-0" />
            <input
              type="text"
              placeholder="Search decks, flashcards, lessons..."
              className="bg-transparent text-sm text-[#111827] placeholder-[#6B7280] outline-none w-full"
            />
          </div>
        </div>

        {/* Topbar Right Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => toast('No new notifications.', { icon: '🔔' })}
            className="rounded-xl border border-[#E5E7EB] bg-white p-2 text-[#6B7280] shadow-xs transition hover:bg-[#F3F4F6] hover:text-[#111827]"
            title="Notifications"
          >
            <Bell size={18} />
          </button>
        </div>
      </div>
    </header>
  )
}
