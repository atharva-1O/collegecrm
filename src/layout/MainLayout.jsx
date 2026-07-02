import { useState, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Sidebar from '../components/layout/Sidebar'
import TopNav from '../components/layout/TopNav'
import { useAuth } from '../context/AuthContext'
import { STORAGE_KEYS } from '../utils/constants'

const routeLabels = {
  dashboard: 'Dashboard',
  students: 'Students',
  faculty: 'Faculty',
  departments: 'Departments',
  courses: 'Courses',
  attendance: 'Attendance',
  timetable: 'Timetable',
  assignments: 'Assignments',
  examination: 'Examination',
  results: 'Results',
  fees: 'Fee Management',
  library: 'Library',
  hostel: 'Hostel',
  transport: 'Transport',
  events: 'Events & Notices',
  reports: 'Reports',
  profile: 'Profile',
  settings: 'Settings',
}

export default function MainLayout() {
  const { user } = useAuth()
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.SIDEBAR) === 'true'
  })
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SIDEBAR, collapsed)
  }, [collapsed])

  const pathParts = location.pathname.split('/').filter(Boolean)
  const breadcrumbs = [
    { label: 'Home', path: '/dashboard' },
    ...pathParts.map((part, i) => ({
      label: routeLabels[part] || part,
      path: i < pathParts.length - 1 ? `/${pathParts.slice(0, i + 1).join('/')}` : null,
    })),
  ]

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
        userRole={user?.role}
      />

      <div
        className="transition-all duration-300"
        style={{ marginLeft: collapsed ? 80 : 260 }}
      >
        <TopNav
          sidebarCollapsed={collapsed}
          onMenuClick={() => setMobileOpen(!mobileOpen)}
          breadcrumbs={breadcrumbs}
        />

        <main className="p-4 lg:p-6 min-h-[calc(100vh-8rem)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="border-t border-border px-6 py-4 text-center text-xs text-text-secondary">
          © 2026 EduCRM College Management System. All rights reserved.
        </footer>
      </div>
    </div>
  )
}
