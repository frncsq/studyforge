export default function LoadingSpinner({ className = '', size = 'md' }) {
  const sizeMap = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-10 w-10',
  }

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className={`animate-spin rounded-full border-2 border-slate-200 border-t-brand-600 dark:border-slate-600 dark:border-t-brand-500 ${sizeMap[size]}`} />
    </div>
  )
}
