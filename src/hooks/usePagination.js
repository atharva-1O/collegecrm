import { useState, useMemo } from 'react'

export const usePagination = (items, itemsPerPage = 10) => {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(items.length / itemsPerPage))

  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return items.slice(start, start + itemsPerPage)
  }, [items, currentPage, itemsPerPage])

  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)))
  }

  const resetPage = () => setCurrentPage(1)

  return { currentPage, totalPages, paginatedItems, goToPage, resetPage, setCurrentPage }
}

export const useFilter = (items, searchFields = [], initialFilters = {}) => {
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState(initialFilters)

  const filteredItems = useMemo(() => {
    let result = items

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter((item) =>
        searchFields.some((field) =>
          String(item[field] || '').toLowerCase().includes(q)
        )
      )
    }

    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== 'all') {
        result = result.filter((item) => String(item[key]) === String(value))
      }
    })

    return result
  }, [items, search, filters, searchFields])

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const clearFilters = () => {
    setSearch('')
    setFilters(initialFilters)
  }

  return { search, setSearch, filters, updateFilter, clearFilters, filteredItems }
}

export const useDebounce = (value, delay = 300) => {
  const [debounced, setDebounced] = useState(value)

  useState(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  })

  return debounced
}
