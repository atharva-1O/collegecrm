import { createContext, useContext, useState, useCallback } from 'react'
import mockData from '../mock'
import { generateId } from '../utils/helpers'

const DataContext = createContext(null)

export const DataProvider = ({ children }) => {
  const [data, setData] = useState(mockData)

  const getById = useCallback(
    (collection, id) => data[collection]?.find((item) => item.id === id),
    [data]
  )

  const addItem = useCallback((collection, item) => {
    setData((prev) => ({
      ...prev,
      [collection]: [{ ...item, id: item.id || generateId(collection.slice(0, 3).toUpperCase()) }, ...prev[collection]],
    }))
  }, [])

  const updateItem = useCallback((collection, id, updates) => {
    setData((prev) => ({
      ...prev,
      [collection]: prev[collection].map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
    }))
  }, [])

  const deleteItem = useCallback((collection, id) => {
    setData((prev) => ({
      ...prev,
      [collection]: prev[collection].filter((item) => item.id !== id),
    }))
  }, [])

  const markNotificationRead = useCallback((id) => {
    updateItem('notifications', id, { read: true })
  }, [updateItem])

  const markAllNotificationsRead = useCallback(() => {
    setData((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }))
  }, [])

  return (
    <DataContext.Provider
      value={{
        data,
        setData,
        getById,
        addItem,
        updateItem,
        deleteItem,
        markNotificationRead,
        markAllNotificationsRead,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}
