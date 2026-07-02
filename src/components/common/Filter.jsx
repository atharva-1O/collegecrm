import { FiFilter, FiX } from 'react-icons/fi'
import { cn } from '../../utils/helpers'
import Select from './Input'

export default function FilterBar({ filters = [], values = {}, onChange, onClear, className }) {
  const hasActive = Object.values(values).some((v) => v && v !== 'all')

  return (
    <div className={cn('flex flex-wrap items-end gap-3', className)}>
      <div className="flex items-center gap-2 text-text-secondary text-sm">
        <FiFilter />
        <span className="font-medium">Filters</span>
      </div>
      {filters.map((filter) => (
        <div key={filter.key} className="min-w-[140px]">
          <select
            value={values[filter.key] || 'all'}
            onChange={(e) => onChange(filter.key, e.target.value)}
            className="w-full rounded-xl border border-border bg-card px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/30 cursor-pointer"
          >
            <option value="all">{filter.label || filter.key}</option>
            {filter.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      ))}
      {hasActive && onClear && (
        <button
          type="button"
          onClick={onClear}
          className="flex items-center gap-1 text-sm text-danger hover:underline"
        >
          <FiX size={14} /> Clear
        </button>
      )}
    </div>
  )
}
