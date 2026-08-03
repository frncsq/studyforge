import { Outlet } from 'react-router-dom'
import Sidebar from '../common/Sidebar'

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-600">
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-5 lg:p-7">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
