import { motion } from 'framer-motion'
import { cn } from '../../utils/helpers'

export default function Card({
  children,
  className,
  hover = false,
  padding = true,
  glass = false,
  onClick,
}) {
  const Component = hover || onClick ? motion.div : 'div'
  const motionProps = hover || onClick
    ? {
        whileHover: { y: -4, transition: { duration: 0.2 } },
        onClick,
        className: cn('cursor-pointer', onClick && 'cursor-pointer'),
      }
    : {}

  return (
    <Component
      {...motionProps}
      className={cn(
        'bg-card rounded-2xl border border-border shadow-soft',
        padding && 'p-6',
        glass && 'glass',
        className
      )}
    >
      {children}
    </Component>
  )
}

export function CardHeader({ title, subtitle, action, className }) {
  return (
    <div className={cn('flex items-start justify-between mb-4', className)}>
      <div>
        {title && <h3 className="text-lg font-semibold text-text-primary">{title}</h3>}
        {subtitle && <p className="text-sm text-text-secondary mt-0.5">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}
