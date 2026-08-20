export default function Card({ children, className = '', ...props }) {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
