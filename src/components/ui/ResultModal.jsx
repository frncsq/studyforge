export default function ResultModal({ isOpen, score, total, onClose, onRetry }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_30px_80px_rgba(15,23,42,0.25)]">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Quiz complete</p>
        <h3 className="mt-3 text-3xl font-bold text-slate-800">Your score</h3>
        <div className="mt-5 rounded-[24px] bg-gradient-to-br from-indigo-50 to-blue-50 p-5 text-center">
          <p className="text-4xl font-black text-indigo-700">{score}/{total}</p>
          <p className="mt-2 text-sm text-slate-600">Great effort. Keep building your streak.</p>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button onClick={onRetry} className="flex-1 rounded-full bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-500">
            Retry Quiz
          </button>
          <button onClick={onClose} className="flex-1 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
