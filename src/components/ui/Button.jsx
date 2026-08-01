const styles = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-200',
  secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50',
  success: 'bg-emerald-500 text-white hover:bg-emerald-400 shadow-lg shadow-emerald-200',
  ghost: 'bg-slate-100 text-slate-700 hover:bg-slate-200',
}

export default function Button({ children, variant = 'primary', className = '', type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-300 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
