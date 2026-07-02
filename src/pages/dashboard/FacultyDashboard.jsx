import { useState, useEffect } from 'react'
import { FiClock, FiClipboard, FiFileText, FiTrendingUp, FiBell } from 'react-icons/fi'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import StatsCard from '../../components/common/StatsCard'
import Card, { CardHeader } from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import { PageLoader } from '../../components/common/Loader'
import BarChartComponent from '../../components/charts/BarChart'
import { formatDate } from '../../utils/helpers'

export default function FacultyDashboard() {
  const { data } = useData()
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  if (loading) return <PageLoader />

  const myCourses = data.courses.filter((c) => c.instructor === user?.name || true).slice(0, 5)
  const myAssignments = data.assignments.slice(0, 5)
  const todayClasses = data.timetable.slice(0, 4)

  const performanceData = [
    { name: 'A', value: 15 }, { name: 'B', value: 28 }, { name: 'C', value: 22 },
    { name: 'D', value: 10 }, { name: 'F', value: 5 },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Good morning, {user?.name?.split(' ')[0]}!</h1>
        <p className="text-text-secondary text-sm mt-1">{user?.department} · Faculty Portal</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard title="Today's Lectures" value={todayClasses.length} icon={FiClock} color="primary" />
        <StatsCard title="Pending Assignments" value={myAssignments.filter((a) => a.status === 'active').length} icon={FiFileText} color="warning" />
        <StatsCard title="Attendance Today" value="92%" change="+3% vs yesterday" trend="up" icon={FiClipboard} color="success" />
        <StatsCard title="Active Courses" value={myCourses.length} icon={FiTrendingUp} color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Today's Lectures" />
          <div className="space-y-3">
            {todayClasses.map((tt) => (
              <div key={tt.id} className="flex items-center gap-4 p-4 rounded-xl bg-background">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <FiClock className="text-primary text-xl" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{tt.courseName}</p>
                  <p className="text-sm text-text-secondary">{tt.timeSlot} · {tt.room} · {tt.type}</p>
                </div>
                <Badge variant="primary">{tt.day}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Assignment Status" />
          <div className="space-y-3">
            {myAssignments.map((asg) => (
              <div key={asg.id} className="p-4 rounded-xl bg-background">
                <div className="flex justify-between items-start mb-2">
                  <p className="font-medium text-sm">{asg.title}</p>
                  <Badge status={asg.status} />
                </div>
                <div className="flex justify-between text-xs text-text-secondary">
                  <span>Due: {formatDate(asg.dueDate)}</span>
                  <span>{asg.submissions}/{asg.totalStudents} submitted</span>
                </div>
                <div className="mt-2 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${(asg.submissions / asg.totalStudents) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Student Performance" subtitle="Grade distribution" />
          <BarChartComponent data={performanceData} height={250} />
        </Card>

        <Card>
          <CardHeader title="Notices" />
          <div className="space-y-3">
            {data.notices.slice(0, 5).map((n) => (
              <div key={n.id} className="p-3 rounded-xl bg-background flex gap-3">
                <FiBell className="text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">{n.title}</p>
                  <p className="text-xs text-text-secondary">{formatDate(n.date)}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
