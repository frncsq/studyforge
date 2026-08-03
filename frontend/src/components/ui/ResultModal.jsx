export default function ResultModal({ isOpen, score, total, onClose, onRetry }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
      <div className="w-full max-w-sm rounded-[12px] border border-slate-200/80 bg-white p-5 sm:p-6 shadow-[0_10px_30px_rgba(15,23,42,0.15)]">
        <p className="text-[13px] font-semibold uppercase tracking-wider text-indigo-600">Quiz Complete</p>
        <h3 className="mt-1 text-[22px] font-bold text-slate-800">Your Score</h3>
        
        <div className="mt-4 rounded-[10px] border border-indigo-100 bg-indigo-50/60 p-4 text-center">
          <p className="text-3xl font-extrabold text-indigo-700">{score}/{total}</p>
          <p className="mt-1 text-[13px] text-slate-600 font-medium">Great effort! Keep building your streak.</p>
        </div>

        <div className="mt-5 flex gap-2.5">
          <button
            onClick={onRetry}
            className="flex-1 h-[42px] inline-flex items-center justify-center rounded-[10px] bg-indigo-600 px-4 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-[1px] hover:bg-indigo-500 active:translate-y-0"
          >
            Retry Quiz
          </button>
          <button
            onClick={onClose}
            className="flex-1 h-[42px] inline-flex items-center justify-center rounded-[10px] border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-all duration-200 hover:-translate-y-[1px] hover:border-slate-300 hover:bg-slate-50 active:translate-y-0"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

