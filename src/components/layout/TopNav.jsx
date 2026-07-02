import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiSearch, FiBell, FiMoon, FiSun, FiMenu, FiUser, FiSettings, FiLogOut, FiChevronDown,
} from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { useData } from '../../context/DataContext'
import { ROLE_LABELS } from '../../utils/constants'
import { formatDateTime } from '../../utils/helpers'
import Avatar from '../common/Avatar'
import Badge from '../common/Badge'

export default function TopNav({ onMenuClick, sidebarCollapsed, breadcrumbs = [] }) {
  const { user, logout } = useAuth()
  const { darkMode, toggleTheme } = useTheme()
  const { data, markNotificationRead, markAllNotificationsRead } = useData()
  const navigate = useNavigate()
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const notifRef = useRef(null)
  const profileRef = useRef(null)

  const unreadCount = data.notifications.filter((n) => !n.read).length

  useEffect(() => {
    const handleClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifications(false)
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header
      className="sticky top-0 z-30 h-16 bg-card/80 glass border-b border-border flex items-center px-4 lg:px-6 gap-4"
      style={{ marginLeft: sidebarCollapsed ? 80 : 260 }}
    >
      <button
        type="button"
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 text-text-secondary"
      >
        <FiMenu size={20} />
      </button>

      {breadcrumbs.length > 0 && (
        <nav className="hidden md:flex items-center gap-2 text-sm">
          {breadcrumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-2">
              {i > 0 && <span className="text-text-secondary">/</span>}
              {crumb.path ? (
                <button
                  type="button"
                  onClick={() => navigate(crumb.path)}
                  className="text-text-secondary hover:text-primary transition-colors"
                >
                  {crumb.label}
                </button>
              ) : (
                <span className="text-text-primary font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
      )}

      <div className="flex-1 max-w-md ml-auto hidden sm:block">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            placeholder="Search students, courses, faculty..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={toggleTheme}
          className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700 text-text-secondary transition-colors"
          aria-label="Toggle dark mode"
        >
          {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
        </button>

        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700 text-text-secondary transition-colors"
          >
            <FiBell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 top-full mt-2 w-80 bg-card rounded-2xl border border-border shadow-2xl overflow-hidden"
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                  <h3 className="font-semibold text-text-primary">Notifications</h3>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-xs text-primary hover:underline"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {data.notifications.slice(0, 8).map((notif) => (
                    <button
                      key={notif.id}
                      type="button"
                      onClick={() => markNotificationRead(notif.id)}
                      className={`w-full text-left px-4 py-3 border-b border-border hover:bg-background transition-colors ${!notif.read ? 'bg-primary/5' : ''}`}
                    >
                      <p className="text-sm font-medium text-text-primary">{notif.title}</p>
                      <p className="text-xs text-text-secondary mt-0.5 line-clamp-2">{notif.message}</p>
                      <p className="text-xs text-text-secondary/70 mt-1">{formatDateTime(notif.date)}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 p-1.5 pr-3 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
          >
            <Avatar name={user?.name} size="sm" />
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-text-primary leading-tight">{user?.name}</p>
              <p className="text-xs text-text-secondary">{ROLE_LABELS[user?.role]}</p>
            </div>
            <FiChevronDown size={14} className="text-text-secondary hidden md:block" />
          </button>

          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 top-full mt-2 w-56 bg-card rounded-2xl border border-border shadow-2xl overflow-hidden py-1"
              >
                <div className="px-4 py-3 border-b border-border">
                  <p className="font-medium text-text-primary">{user?.name}</p>
                  <p className="text-xs text-text-secondary">{user?.email}</p>
                  <Badge variant="primary" className="mt-2">{ROLE_LABELS[user?.role]}</Badge>
                </div>
                <button
                  type="button"
                  onClick={() => { navigate('/profile'); setShowProfile(false) }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-text-primary hover:bg-background"
                >
                  <FiUser /> Profile
                </button>
                <button
                  type="button"
                  onClick={() => { navigate('/settings'); setShowProfile(false) }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-text-primary hover:bg-background"
                >
                  <FiSettings /> Settings
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-danger hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <FiLogOut /> Logout
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
