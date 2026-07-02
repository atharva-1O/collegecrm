import { useAuth } from '../../context/AuthContext'
import AdminDashboard from './AdminDashboard'
import FacultyDashboard from './FacultyDashboard'
import StudentDashboard from './StudentDashboard'
import { ROLES } from '../../utils/constants'

export default function DashboardPage() {
  const { user } = useAuth()

  switch (user?.role) {
    case ROLES.ADMIN:
      return <AdminDashboard />
    case ROLES.FACULTY:
      return <FacultyDashboard />
    case ROLES.STUDENT:
      return <StudentDashboard />
    default:
      return <AdminDashboard />
  }
}
