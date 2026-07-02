import { useState, useEffect } from 'react'
import { FiClipboard, FiBook, FiFileText, FiAward, FiDollarSign, FiCalendar } from 'react-icons/fi'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import StatsCard from '../../components/common/StatsCard'
import Card, { CardHeader } from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import { PageLoader } from '../../components/common/Loader'
import PieChartComponent from '../../components/charts/PieChart'
import { formatCurrency, formatDate } from '../../utils/helpers'

export default function StudentDashboard() {
  const { data } = useData()
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  if (loading) return <PageLoader />

  const student = data.students.find((s) => s.id === user?.studentId) || data.students[0]
  const myFees = data.fees.find((f) => f.studentId === student?.id) || data.fees[0]
  const myResults = data.results.filter((r) => r.studentId === student?.id).slice(0, 5)
  const myAssignments = data.assignments.slice(0, 4)
  const myExams = data.exams.filter((e) => e.status === 'scheduled').slice(0, 4)

  const attendanceData = [
    { name: 'Present', value: 85 },
    { name: 'Absent', value: 8 },
    { name: 'Late', value: 7 },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Hello, {user?.name?.split(' ')[0]}!</h1>
        <p className="text-text-secondary text-sm mt-1">{student?.department} · Year {student?.year} · GPA: {student?.gpa}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard title="Attendance" value="85%" change="This semester" icon={FiClipboard} color="success" />
        <StatsCard title="Enrolled Courses" value={data.courses.filter((c) => c.year === student?.year).length} icon={FiBook} color="primary" />
        <StatsCard title="Pending Assignments" value={myAssignments.filter((a) => a.status === 'active').length} icon={FiFileText} color="warning" />
        <StatsCard title="Fee Status" value={myFees?.status === 'paid' ? 'Paid' : formatCurrency(myFees?.dueAmount)} icon={FiDollarSign} color={myFees?.status === 'paid' ? 'success' : 'danger'} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader title="Attendance Overview" />
          <PieChartComponent data={attendanceData} height={220} />
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader title="Recent Results" />
          <div className="space-y-2">
            {myResults.map((r) => (
              <div key={r.id} className="flex items-center justify-between p-3 rounded-xl bg-background">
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
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Upcoming Assignments" />
          <div className="space-y-3">
            {myAssignments.map((a) => (
              <div key={a.id} className="p-3 rounded-xl bg-background flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium">{a.title}</p>
                  <p className="text-xs text-text-secondary">Due: {formatDate(a.dueDate)}</p>
                </div>
                <Badge status={a.status} />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Exam Schedule" />
          <div className="space-y-3">
            {myExams.map((e) => (
              <div key={e.id} className="p-3 rounded-xl bg-background flex gap-3">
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
      </div>
    </div>
  )
}
