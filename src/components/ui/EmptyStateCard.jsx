export default function EmptyStateCard({ title }) {
  return (
    <div className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 p-6 text-center shadow-inner shadow-slate-100">
      <p className="text-base font-medium text-slate-500">{title}</p>
      <p className="mt-2 text-sm text-slate-400">No AI content generated yet.</p>
    </div>
  )
}
