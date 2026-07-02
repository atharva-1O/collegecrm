export const formatDate = (date) => {
  if (!date) return '—'
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'Asia/Kolkata',
  })
}

export const formatDateTime = (date) => {
  if (!date) return '—'
  return new Date(date).toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  })
}

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount || 0)
}

export const getInitials = (name = '') => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export const generateId = (prefix = 'ID') => {
  return `${prefix}${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 6).toUpperCase()}`
}

export const cn = (...classes) => classes.filter(Boolean).join(' ')

export const truncate = (str, length = 50) => {
  if (!str) return ''
  return str.length > length ? `${str.slice(0, length)}...` : str
}

export const getStatusColor = (status) => {
  const map = {
    active: 'primary',
    present: 'success',
    paid: 'success',
    completed: 'success',
    approved: 'success',
    pass: 'success',
    submitted: 'success',
    reviewed: 'success',
    inactive: 'secondary',
    absent: 'danger',
    overdue: 'danger',
    failed: 'danger',
    rejected: 'danger',
    cancelled: 'danger',
    fail: 'danger',
    pending: 'warning',
    partial: 'warning',
    ongoing: 'warning',
    in_progress: 'primary',
    scheduled: 'primary',
    upcoming: 'primary',
    high: 'danger',
    medium: 'warning',
    low: 'secondary',
  }
  return map[status?.toLowerCase()] || 'secondary'
}

export const randomFrom = (arr) => arr[Math.floor(Math.random() * arr.length)]

export const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

export const randomDate = (start, end) => {
  const startTime = start.getTime()
  const endTime = end.getTime()
  return new Date(startTime + Math.random() * (endTime - startTime))
}

export const sortByName = (items, key = 'name') =>
  [...items].sort((a, b) => String(a[key] || '').localeCompare(String(b[key] || ''), 'en', { sensitivity: 'base' }))

export const CHART_COLORS = {
  primary: '#2563EB',
  secondary: '#3B82F6',
  accent: '#60A5FA',
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',
  purple: '#8B5CF6',
  pink: '#EC4899',
}

export const getChartTheme = (darkMode) => ({
  grid: darkMode ? '#334155' : '#E5E7EB',
  tick: darkMode ? '#CBD5E1' : '#6B7280',
  tooltipBg: darkMode ? '#1E293B' : '#FFFFFF',
  tooltipBorder: darkMode ? '#334155' : '#E5E7EB',
  tooltipText: darkMode ? '#F1F5F9' : '#1F2937',
})
