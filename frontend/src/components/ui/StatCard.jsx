export default function StatCard({ label, value, detail, accent = 'indigo' }) {
  const accentStyles = {
    indigo: 'bg-indigo-50 text-indigo-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    blue: 'bg-blue-50 text-blue-600',
    violet: 'bg-violet-50 text-violet-600',
  }

  return (
    <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_16px_40px_rgba(15,23,42,0.04)]">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-500">{label}</p>
        <span className={`rounded-xl px-2.5 py-1 text-xs font-semibold ${accentStyles[accent]}`}>
          {detail}
        </span>
      </div>
      <p className="mt-5 text-3xl font-bold tracking-tight text-slate-800">{value}</p>
    </div>
  )
}
