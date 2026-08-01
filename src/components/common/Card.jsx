export default function Card({ children, className = '', ...props }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-lg shadow-slate-200/60 backdrop-blur-sm ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
