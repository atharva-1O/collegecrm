import { useState, useEffect } from 'react'
import {
  FiUsers, FiUserCheck, FiBook, FiDollarSign, FiTrendingUp, FiCalendar,
  FiBell, FiActivity, FiClock,
} from 'react-icons/fi'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import StatsCard from '../../components/common/StatsCard'
import Card, { CardHeader } from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import { PageLoader } from '../../components/common/Loader'
import BarChartComponent from '../../components/charts/BarChart'
import LineChartComponent from '../../components/charts/LineChart'
import PieChartComponent, { DonutChart } from '../../components/charts/PieChart'
import AreaChartComponent from '../../components/charts/AreaChart'
import { formatCurrency, formatDateTime, formatDate } from '../../utils/helpers'
import { useNavigate } from 'react-router-dom'

export default function AdminDashboard() {
  const { data } = useData()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(t)
  }, [])

  if (loading) return <PageLoader />

  const totalFees = data.fees.reduce((s, f) => s + f.paidAmount, 0)
  const pendingFees = data.fees.filter((f) => f.status === 'pending' || f.status === 'overdue').length
  const presentToday = data.attendance.filter((a) => a.status === 'present').length

  const deptStats = data.departments.map((d) => ({
    name: d.code,
    students: d.studentCount,
    faculty: d.facultyCount,
  }))

  const admissionData = [
    { name: 'Jan', value: 45 }, { name: 'Feb', value: 52 }, { name: 'Mar', value: 38 },
    { name: 'Apr', value: 65 }, { name: 'May', value: 48 }, { name: 'Jun', value: 72 },
  ]

  const feeCollection = [
    { name: 'Sem 1', collected: 850000, pending: 120000 },
    { name: 'Sem 2', collected: 920000, pending: 95000 },
    { name: 'Sem 3', collected: 780000, pending: 150000 },
    { name: 'Sem 4', collected: 890000, pending: 110000 },
  ]

  const studentDistribution = data.departments.slice(0, 6).map((d) => ({
    name: d.name.split(' ')[0],
    value: d.studentCount,
  }))

  const attendanceTrend = [
    { name: 'Mon', value: 92 }, { name: 'Tue', value: 88 }, { name: 'Wed', value: 95 },
    { name: 'Thu', value: 90 }, { name: 'Fri', value: 87 },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Welcome back, {user?.name?.split(' ')[0]}!</h1>
        <p className="text-text-secondary text-sm mt-1">Here&apos;s what&apos;s happening at your institution today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard title="Total Students" value={data.students.length} change="+12% from last month" trend="up" icon={FiUsers} color="primary" />
        <StatsCard title="Faculty Members" value={data.faculty.length} change="+2 new hires" trend="up" icon={FiUserCheck} color="success" />
        <StatsCard title="Active Courses" value={data.courses.filter((c) => c.status === 'active').length} icon={FiBook} color="purple" />
        <StatsCard title="Fee Collected" value={formatCurrency(totalFees)} change={`${pendingFees} pending`} icon={FiDollarSign} color="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader title="Admissions Overview" subtitle="Monthly enrollment trends" />
          <AreaChartComponent data={admissionData} height={280} />
        </Card>
        <Card>
          <CardHeader title="Student Distribution" subtitle="By department" />
          <DonutChart data={studentDistribution} height={280} />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Department Statistics" />
          <BarChartComponent
            data={deptStats}
            xKey="name"
            bars={[
              { dataKey: 'students', fill: '#2563EB', name: 'Students' },
              { dataKey: 'faculty', fill: '#60A5FA', name: 'Faculty' },
            ]}
            height={280}
          />
        </Card>
        <Card>
          <CardHeader title="Fee Collection" subtitle="Semester-wise breakdown" />
          <BarChartComponent
            data={feeCollection}
            xKey="name"
            bars={[
              { dataKey: 'collected', fill: '#22C55E', name: 'Collected' },
              { dataKey: 'pending', fill: '#F59E0B', name: 'Pending' },
            ]}
            height={280}
          />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader title="Attendance Analytics" subtitle="Weekly trend (%)" />
          <LineChartComponent
            data={attendanceTrend}
            lines={[{ dataKey: 'value', stroke: '#2563EB', name: 'Attendance %' }]}
            height={220}
          />
        </Card>

        <Card>
          <CardHeader title="Today's Classes" subtitle={`${data.timetable.length} scheduled`} />
          <div className="space-y-3 max-h-[220px] overflow-y-auto">
            {data.timetable.slice(0, 5).map((tt) => (
              <div key={tt.id} className="flex items-center gap-3 p-3 rounded-xl bg-background">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FiClock className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{tt.courseName}</p>
                  <p className="text-xs text-text-secondary">{tt.timeSlot} · {tt.room}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Notice Board" />
          <div className="space-y-3 max-h-[220px] overflow-y-auto">
            {data.notices.slice(0, 4).map((notice) => (
              <div key={notice.id} className="p-3 rounded-xl bg-background">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium line-clamp-1">{notice.title}</p>
                  <Badge status={notice.priority} />
                </div>
                <p className="text-xs text-text-secondary mt-1">{formatDate(notice.date)}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Recent Activities" icon={<FiActivity />} />
          <div className="space-y-3">
            {data.activities.slice(0, 6).map((act) => (
              <div key={act.id} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm">{act.action}</p>
                  <p className="text-xs text-text-secondary">{act.user} · {act.module}</p>
                </div>
                <span className="text-xs text-text-secondary shrink-0">{formatDateTime(act.timestamp)}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Upcoming Events" />
          <div className="space-y-3">
            {data.events.filter((e) => e.status === 'upcoming').slice(0, 5).map((event) => (
              <div key={event.id} className="flex items-center gap-3 p-3 rounded-xl bg-background">
                <div className="w-12 h-12 rounded-xl gradient-primary flex flex-col items-center justify-center text-white text-xs font-bold">
                  <span>{new Date(event.date).getDate()}</span>
                  <span>{new Date(event.date).toLocaleString('en', { month: 'short' })}</span>
                </div>
                <div>
                  <p className="text-sm font-medium">{event.title}</p>
                  <p className="text-xs text-text-secondary">{event.location}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card padding={false} className="p-6">
        <CardHeader title="Quick Actions" />
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => navigate('/students')}>Add Student</Button>
          <Button variant="outline" onClick={() => navigate('/courses')}>Manage Courses</Button>
          <Button variant="outline" onClick={() => navigate('/fees')}>Fee Reports</Button>
          <Button variant="outline" onClick={() => navigate('/reports')}>View Reports</Button>
        </div>
      </Card>
    </div>
  )
}
