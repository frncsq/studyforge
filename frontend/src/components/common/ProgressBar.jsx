export default function ProgressBar({ value, label, className = '', showValue = true }) {
  const safeValue = Math.min(100, Math.max(0, value || 0))

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>{label}</span>
          {showValue && <span className="font-medium text-slate-700 dark:text-slate-200">{safeValue}%</span>}
        </div>
      )}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
        <div
          className="h-full rounded-full bg-brand-600 transition-all duration-300"
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  )
}
