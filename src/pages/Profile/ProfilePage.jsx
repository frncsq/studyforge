export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/50">
        <h1 className="text-3xl font-bold text-slate-800">Profile</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          Personal Details
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          Achievements
        </div>
      </div>
    </div>
  )
}
