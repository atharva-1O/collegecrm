import { FiPlus } from 'react-icons/fi'
import Button from './Button'

export default function PageHeader({ title, subtitle, actionLabel, onAction, actionIcon, children }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">{title}</h1>
        {subtitle && <p className="text-sm text-text-secondary mt-1">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        {children}
        {onAction && (
          <Button onClick={onAction} icon={actionIcon || <FiPlus />}>
            {actionLabel || 'Add New'}
          </Button>
        )}
      </div>
    </div>
  )
}
