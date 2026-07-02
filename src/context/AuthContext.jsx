import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { MOCK_USERS, STORAGE_KEYS } from '../utils/constants'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.AUTH)
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        localStorage.removeItem(STORAGE_KEYS.AUTH)
      }
    }
    setLoading(false)
  }, [])

  const login = useCallback(async (email, password) => {
    await new Promise((r) => setTimeout(r, 800))
    const found = MOCK_USERS.find(
      (u) => u.email === email && u.password === password
    )
    if (!found) {
      throw new Error('Invalid email or password')
    }
    const { password: _, ...safeUser } = found
    setUser(safeUser)
    localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(safeUser))
    return safeUser
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem(STORAGE_KEYS.AUTH)
  }, [])

  const updateProfile = useCallback((updates) => {
    setUser((prev) => {
      const updated = { ...prev, ...updates }
      localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(updated))
      return updated
    })
  }, [])

  const hasRole = useCallback(
    (...roles) => roles.includes(user?.role),
    [user]
  )

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateProfile, hasRole, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
