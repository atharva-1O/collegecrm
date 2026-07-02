import { cn, getStatusColor } from '../../utils/helpers'

const colorMap = {
  primary: 'bg-blue-100 text-primary dark:bg-blue-900/40 dark:text-blue-300',
  secondary: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
  success: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  warning: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
  danger: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
}

export default function Badge({ children, variant, status, className, dot = false }) {
  const color = variant || getStatusColor(status) || 'secondary'
  const displayText = children || (status ? String(status).replace(/_/g, ' ') : '')

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium capitalize',
        colorMap[color] || colorMap.secondary,
        className
      )}
    >
      {dot && (
        <span className={cn('w-1.5 h-1.5 rounded-full', {
          'bg-green-500': color === 'success',
          'bg-orange-500': color === 'warning',
          'bg-red-500': color === 'danger',
          'bg-blue-500': color === 'primary',
          'bg-slate-400': color === 'secondary',
        })} />
      )}
      {displayText}
    </span>
  )
}
