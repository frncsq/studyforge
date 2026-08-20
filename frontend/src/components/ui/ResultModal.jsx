export default function ResultModal({ isOpen, score, total, onClose, onRetry }) {
  if (!isOpen) return null

  const pct = total > 0 ? Math.round((score / total) * 100) : 0

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
      <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-700 dark:bg-slate-800">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">Quiz Complete</p>
        <h3 className="mt-1 text-lg font-bold text-slate-800 dark:text-slate-100">Your Score</h3>

        <div className="mt-4 rounded-lg border border-slate-100 bg-slate-50 p-4 text-center dark:border-slate-600 dark:bg-slate-700/50">
          <p className="text-3xl font-bold text-slate-800 dark:text-slate-100">{score}/{total}</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{pct}% correct</p>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            onClick={onRetry}
            className="flex-1 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-700"
          >
            Retry
          </button>
          <button
            onClick={onClose}
            className="flex-1 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
