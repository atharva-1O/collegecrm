import { cn, getStatusColor } from '../../utils/helpers'

const colorMap = {
  primary: 'bg-blue-100 text-primary dark:bg-blue-900/30',
  secondary: 'bg-gray-100 text-text-secondary dark:bg-slate-700',
  success: 'bg-green-100 text-success dark:bg-green-900/30',
  warning: 'bg-amber-100 text-warning dark:bg-amber-900/30',
  danger: 'bg-red-100 text-danger dark:bg-red-900/30',
}

export default function Badge({ children, variant, status, className, dot = false }) {
  const color = variant || getStatusColor(status) || 'secondary'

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
          'bg-success': color === 'success',
          'bg-warning': color === 'warning',
          'bg-danger': color === 'danger',
          'bg-primary': color === 'primary',
          'bg-gray-400': color === 'secondary',
        })} />
      )}
      {children || status}
    </span>
  )
}
