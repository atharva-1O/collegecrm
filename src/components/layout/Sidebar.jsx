import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiHome, FiUsers, FiUserCheck, FiBook, FiBookOpen, FiCalendar,
  FiClipboard, FiFileText, FiAward, FiDollarSign, FiArchive,
  FiTruck, FiBell, FiBarChart2, FiSettings, FiChevronLeft,
  FiChevronRight, FiGrid, FiClock, FiMapPin,
} from 'react-icons/fi'
import { cn } from '../../utils/helpers'
import { ROLES } from '../../utils/constants'

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: FiHome, roles: [ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT, ROLES.PARENT] },
  { path: '/students', label: 'Students', icon: FiUsers, roles: [ROLES.ADMIN] },
  { path: '/faculty', label: 'Faculty', icon: FiUserCheck, roles: [ROLES.ADMIN] },
  { path: '/departments', label: 'Departments', icon: FiGrid, roles: [ROLES.ADMIN] },
  { path: '/courses', label: 'Courses', icon: FiBook, roles: [ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT] },
  { path: '/attendance', label: 'Attendance', icon: FiClipboard, roles: [ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT, ROLES.PARENT] },
  { path: '/timetable', label: 'Timetable', icon: FiClock, roles: [ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT] },
  { path: '/assignments', label: 'Assignments', icon: FiFileText, roles: [ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT] },
  { path: '/examination', label: 'Examination', icon: FiAward, roles: [ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT] },
  { path: '/results', label: 'Results', icon: FiBarChart2, roles: [ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT, ROLES.PARENT] },
  { path: '/fees', label: 'Fee Management', icon: FiDollarSign, roles: [ROLES.ADMIN, ROLES.STUDENT, ROLES.PARENT] },
  { path: '/library', label: 'Library', icon: FiBookOpen, roles: [ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT] },
//  { path: '/transport', label: 'Transport', icon: FiTruck, roles: [ROLES.ADMIN, ROLES.STUDENT] },
  { path: '/events', label: 'Events & Notices', icon: FiBell, roles: [ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT, ROLES.PARENT] },
  { path: '/reports', label: 'Reports', icon: FiBarChart2, roles: [ROLES.ADMIN] },
  { path: '/settings', label: 'Settings', icon: FiSettings, roles: [ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT, ROLES.PARENT] },
]

export default function Sidebar({ collapsed, onToggle, userRole }) {
  const location = useLocation()
  const filteredNav = navItems.filter((item) => item.roles.includes(userRole))

  return (
    <motion.aside
      animate={{ width: collapsed ? 80 : 260 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed left-0 top-0 h-screen bg-sidebar text-white z-40 flex flex-col shadow-xl"
    >
      <div className="flex items-center gap-3 px-4 h-16 border-b border-white/10">
        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center font-bold text-lg shrink-0">
          E
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="overflow-hidden"
            >
              <h1 className="font-bold text-lg leading-tight">EduCRM</h1>
              <p className="text-xs text-blue-200">College Management</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {filteredNav.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/')
          return (
            <NavLink
              key={item.path}
              to={item.path}
              title={collapsed ? item.label : undefined}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-white/15 text-white shadow-sm'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              )}
            >
              <Icon size={20} className="shrink-0" />
              {!collapsed && <span>{item.label}</span>}
              {isActive && !collapsed && (
                <motion.div
                  layoutId="sidebar-indicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-accent"
                />
              )}
            </NavLink>
          )
        })}
      </nav>

      <button
        type="button"
        onClick={onToggle}
        className="flex items-center justify-center h-12 border-t border-white/10 text-blue-200 hover:text-white hover:bg-white/5 transition-colors"
      >
        {collapsed ? <FiChevronRight size={18} /> : <FiChevronLeft size={18} />}
      </button>
    </motion.aside>
  )
}
