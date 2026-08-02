import { Outlet } from 'react-router-dom'
import Sidebar from '../common/Sidebar'

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
