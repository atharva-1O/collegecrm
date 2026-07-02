import { useState, useEffect, useMemo } from 'react'
import {
  FiClipboard, FiBook, FiFileText, FiAward, FiDollarSign, FiCalendar, FiBell, FiTrendingUp,
} from 'react-icons/fi'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import StatsCard from '../../components/common/StatsCard'
import Card, { CardHeader } from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import { PageLoader } from '../../components/common/Loader'
import PieChartComponent from '../../components/charts/PieChart'
import LineChartComponent from '../../components/charts/LineChart'
import { formatCurrency, formatDate, CHART_COLORS } from '../../utils/helpers'

export default function StudentDashboard() {
  const { data } = useData()
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  const student = data.students.find((s) => s.id === user?.studentId)
  const myResults = data.results.filter((r) => r.studentId === student?.id)

  const progressData = useMemo(() => {
    const semesters = [...new Set(myResults.map((r) => r.semester))].sort()
    return semesters.map((sem) => {
      const semResults = myResults.filter((r) => r.semester === sem)
      const avg = semResults.reduce((s, r) => s + (r.marks / r.totalMarks) * 10, 0) / (semResults.length || 1)
      return { name: `Sem ${sem}`, value: parseFloat(avg.toFixed(2)) }
    })
  }, [myResults])

  if (loading) return <PageLoader />

  const myFees = data.fees.find((f) => f.studentId === student?.id)
  const myAttendance = data.attendance.filter((a) => a.studentId === student?.id)
  const myAssignments = data.assignments.filter((a) => {
    const course = data.courses.find((c) => c.id === a.courseId)
    return course?.departmentId === student?.departmentId
  })
  const myExams = data.exams.filter((e) => {
    const course = data.courses.find((c) => c.id === e.courseId)
    return course?.departmentId === student?.departmentId && e.status === 'scheduled'
  })
  const myNotices = data.notices.filter((n) => n.targetAudience === 'all' || n.targetAudience === 'students')

  const presentCount = myAttendance.filter((a) => a.status === 'present').length
  const absentCount = myAttendance.filter((a) => a.status === 'absent').length
  const lateCount = myAttendance.filter((a) => a.status === 'late').length
  const totalAtt = myAttendance.length || 1
  const attendancePct = Math.round((presentCount / totalAtt) * 100)

  const attendanceData = [
    { name: 'Present', value: presentCount },
    { name: 'Absent', value: absentCount },
    { name: 'Late', value: lateCount },
  ]

  if (!student) {
    return <div className="text-text-secondary">Student profile not found.</div>
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Hello, {student.name.split(' ')[0]}!</h1>
        <p className="text-text-secondary text-sm mt-1">{student.department} · Year {student.year} · GPA: {student.gpa} · {student.id}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatsCard title="Attendance" value={`${attendancePct}%`} change="This semester" icon={FiClipboard} color="success" />
        <StatsCard title="Enrolled Courses" value={data.courses.filter((c) => c.departmentId === student.departmentId).length} icon={FiBook} color="primary" />
        <StatsCard title="Pending Assignments" value={myAssignments.filter((a) => a.status === 'pending' || a.status === 'in_progress').length} icon={FiFileText} color="warning" />
        <StatsCard title="Fee Status" value={myFees?.status === 'paid' ? 'Paid' : formatCurrency(myFees?.dueAmount)} icon={FiDollarSign} color={myFees?.status === 'paid' ? 'success' : 'danger'} />
      </div>

      <div>
        <h2 className="text-lg font-semibold text-text-primary mb-4">Academic Progress</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader title="Attendance Overview" />
            <PieChartComponent
              data={attendanceData}
              height={220}
              colors={[CHART_COLORS.success, CHART_COLORS.danger, CHART_COLORS.warning]}
            />
          </Card>

          <Card>
            <CardHeader title="GPA Trend" subtitle="Semester-wise performance" />
            {progressData.length > 0 ? (
              <LineChartComponent
                data={progressData}
                lines={[{ dataKey: 'value', stroke: CHART_COLORS.primary, name: 'GPA' }]}
                height={220}
              />
            ) : (
              <p className="text-sm text-text-secondary py-8 text-center">No results yet</p>
            )}
          </Card>

          <Card>
            <CardHeader title="Fee Summary" />
            {myFees ? (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-background text-center">
                    <p className="text-xs text-text-secondary">Total</p>
                    <p className="font-bold text-sm">{formatCurrency(myFees.totalAmount)}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-background text-center">
                    <p className="text-xs text-text-secondary">Paid</p>
                    <p className="font-bold text-sm text-success">{formatCurrency(myFees.paidAmount)}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-background text-center">
                    <p className="text-xs text-text-secondary">Due</p>
                    <p className="font-bold text-sm text-danger">{formatCurrency(myFees.dueAmount)}</p>
                  </div>
                </div>
                <Badge status={myFees.status} dot>{myFees.status}</Badge>
              </div>
            ) : (
              <p className="text-sm text-text-secondary">No fee records</p>
            )}
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Recent Results" />
          <div className="space-y-2">
            {myResults.slice(0, 5).map((r) => (
              <div key={r.id} className="flex items-center justify-between p-3 rounded-xl bg-background hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-colors">
                <div>
                  <p className="text-sm font-medium">{r.courseName}</p>
                  <p className="text-xs text-text-secondary">{r.examName}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">{r.marks}/{r.totalMarks}</p>
                  <Badge status={r.status}>{r.grade}</Badge>
                </div>
              </div>
            ))}
            {myResults.length === 0 && <p className="text-sm text-text-secondary py-4">No results available</p>}
          </div>
        </Card>

        <Card>
          <CardHeader title="Upcoming Assignments" />
          <div className="space-y-3">
            {myAssignments.slice(0, 4).map((a) => (
              <div key={a.id} className="p-3 rounded-xl bg-background flex justify-between items-center hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-colors">
                <div>
                  <p className="text-sm font-medium">{a.title}</p>
                  <p className="text-xs text-text-secondary">Due: {formatDate(a.dueDate)}</p>
                </div>
                <Badge status={a.status} />
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Exam Schedule" />
          <div className="space-y-3">
            {myExams.slice(0, 4).map((e) => (
              <div key={e.id} className="p-3 rounded-xl bg-background flex gap-3 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FiCalendar className="text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">{e.title}</p>
                  <p className="text-xs text-text-secondary">{formatDate(e.date)} · {e.duration} · {e.room}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Notices" icon={<FiBell />} />
          <div className="space-y-3">
            {myNotices.slice(0, 4).map((n) => (
              <div key={n.id} className="p-3 rounded-xl bg-background hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-colors">
                <p className="text-sm font-medium">{n.title}</p>
                <p className="text-xs text-text-secondary mt-1">{formatDate(n.date)}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
