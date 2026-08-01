const variants = {
  primary: 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-500',
  secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50',
  success: 'bg-emerald-500 text-white shadow-lg shadow-emerald-200 hover:bg-emerald-400',
  ghost: 'bg-slate-100 text-slate-700 hover:bg-slate-200',
  danger: 'bg-rose-500 text-white shadow-lg shadow-rose-200 hover:bg-rose-400',
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  as: Component = 'button',
  ...props
}) {
  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
