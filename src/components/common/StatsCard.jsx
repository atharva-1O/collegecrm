import { motion } from 'framer-motion'
import { cn } from '../../utils/helpers'

export default function StatsCard({ title, value, change, icon: Icon, color = 'primary', trend }) {
  const colors = {
    primary: 'from-blue-500 to-blue-600',
    success: 'from-green-500 to-green-600',
    warning: 'from-amber-500 to-amber-600',
    danger: 'from-red-500 to-red-600',
    purple: 'from-purple-500 to-purple-600',
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-card rounded-2xl border border-border p-6 shadow-soft hover:shadow-card transition-shadow"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-text-secondary font-medium">{title}</p>
          <p className="text-2xl font-bold text-text-primary mt-1">{value}</p>
          {change && (
            <p className={cn('text-xs mt-2 font-medium', trend === 'up' ? 'text-success' : trend === 'down' ? 'text-danger' : 'text-text-secondary')}>
              {change}
            </p>
          )}
        </div>
        {Icon && (
          <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center text-white bg-gradient-to-br shadow-sm', colors[color])}>
            <Icon size={22} />
          </div>
        )}
      </div>
    </motion.div>
  )
}

export function DataCard({ label, value, sublabel, className }) {
  return (
    <div className={cn('bg-background rounded-xl p-4', className)}>
      <p className="text-xs text-text-secondary font-medium uppercase tracking-wide">{label}</p>
      <p className="text-lg font-semibold text-text-primary mt-1">{value}</p>
      {sublabel && <p className="text-xs text-text-secondary mt-0.5">{sublabel}</p>}
    </div>
  )
}
