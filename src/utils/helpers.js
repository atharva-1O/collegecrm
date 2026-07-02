export const formatDate = (date) => {
  if (!date) return '—'
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export const formatDateTime = (date) => {
  if (!date) return '—'
  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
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
    active: 'success',
    present: 'success',
    paid: 'success',
    completed: 'success',
    approved: 'success',
    inactive: 'secondary',
    absent: 'danger',
    overdue: 'danger',
    failed: 'danger',
    rejected: 'danger',
    pending: 'warning',
    partial: 'warning',
    ongoing: 'warning',
    scheduled: 'primary',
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
