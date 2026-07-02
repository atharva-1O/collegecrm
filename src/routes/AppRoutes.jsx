import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from '../context/AuthContext'
import { ThemeProvider } from '../context/ThemeContext'
import { DataProvider } from '../context/DataContext'
import MainLayout from '../layout/MainLayout'
import ProtectedRoute, { PublicRoute } from './ProtectedRoute'
import LoginPage from '../pages/auth/LoginPage'
import DashboardPage from '../pages/dashboard/DashboardPage'
import StudentsPage from '../pages/students/StudentsPage'
import FacultyPage from '../pages/faculty/FacultyPage'
import DepartmentsPage from '../pages/departments/DepartmentsPage'
import CoursesPage from '../pages/courses/CoursesPage'
import AttendancePage from '../pages/attendance/AttendancePage'
import TimetablePage from '../pages/timetable/TimetablePage'
import AssignmentsPage from '../pages/assignments/AssignmentsPage'
import ExaminationPage from '../pages/examination/ExaminationPage'
import ResultsPage from '../pages/results/ResultsPage'
import FeesPage from '../pages/fees/FeesPage'
import LibraryPage from '../pages/library/LibraryPage'
import HostelPage from '../pages/hostel/HostelPage'
import TransportPage from '../pages/transport/TransportPage'
import EventsPage from '../pages/events/EventsPage'
import ReportsPage from '../pages/reports/ReportsPage'
import ProfilePage from '../pages/profile/ProfilePage'
import SettingsPage from '../pages/settings/SettingsPage'
import { ROLES } from '../utils/constants'

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ThemeProvider>
          <DataProvider>
            <Routes>
              <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />

              <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/students" element={<ProtectedRoute roles={[ROLES.ADMIN]}><StudentsPage /></ProtectedRoute>} />
                <Route path="/faculty" element={<ProtectedRoute roles={[ROLES.ADMIN]}><FacultyPage /></ProtectedRoute>} />
                <Route path="/departments" element={<ProtectedRoute roles={[ROLES.ADMIN]}><DepartmentsPage /></ProtectedRoute>} />
                <Route path="/courses" element={<ProtectedRoute roles={[ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT]}><CoursesPage /></ProtectedRoute>} />
                <Route path="/attendance" element={<ProtectedRoute roles={[ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT]}><AttendancePage /></ProtectedRoute>} />
                <Route path="/timetable" element={<ProtectedRoute roles={[ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT]}><TimetablePage /></ProtectedRoute>} />
                <Route path="/assignments" element={<ProtectedRoute roles={[ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT]}><AssignmentsPage /></ProtectedRoute>} />
                <Route path="/examination" element={<ProtectedRoute roles={[ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT]}><ExaminationPage /></ProtectedRoute>} />
                <Route path="/results" element={<ProtectedRoute roles={[ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT]}><ResultsPage /></ProtectedRoute>} />
                <Route path="/fees" element={<ProtectedRoute roles={[ROLES.ADMIN, ROLES.STUDENT]}><FeesPage /></ProtectedRoute>} />
                <Route path="/library" element={<ProtectedRoute roles={[ROLES.ADMIN]}><LibraryPage /></ProtectedRoute>} />
                <Route path="/hostel" element={<ProtectedRoute roles={[ROLES.ADMIN]}><HostelPage /></ProtectedRoute>} />
                <Route path="/transport" element={<ProtectedRoute roles={[ROLES.ADMIN]}><TransportPage /></ProtectedRoute>} />
                <Route path="/events" element={<ProtectedRoute roles={[ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT]}><EventsPage /></ProtectedRoute>} />
                <Route path="/reports" element={<ProtectedRoute roles={[ROLES.ADMIN]}><ReportsPage /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute roles={[ROLES.STUDENT]}><ProfilePage /></ProtectedRoute>} />
                <Route path="/settings" element={<SettingsPage />} />
              </Route>

              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>

            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: '#fff',
                  color: '#1F2937',
                  borderRadius: '12px',
                  border: '1px solid #E5E7EB',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
                },
              }}
            />
          </DataProvider>
        </ThemeProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
