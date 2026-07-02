import { useState, useEffect } from 'react'
import { FiClipboard, FiTrendingUp, FiDollarSign, FiBell, FiMessageSquare } from 'react-icons/fi'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import StatsCard from '../../components/common/StatsCard'
import Card, { CardHeader } from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Avatar from '../../components/common/Avatar'
import { PageLoader } from '../../components/common/Loader'
import LineChartComponent from '../../components/charts/LineChart'
import { formatCurrency, formatDate } from '../../utils/helpers'

export default function ParentDashboard() {
  const { data } = useData()
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  if (loading) return <PageLoader />

  const child = data.students.find((s) => s.id === user?.childId) || data.students[0]
  const childFees = data.fees.find((f) => f.studentId === child?.id)
  const childResults = data.results.filter((r) => r.studentId === child?.id).slice(0, 4)

  const progressData = [
    { name: 'Sem 1', value: 3.2 }, { name: 'Sem 2', value: 3.4 },
    { name: 'Sem 3', value: 3.5 }, { name: 'Sem 4', value: 3.6 },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Avatar name={child?.name} size="xl" />
        <div>
          <h1 className="text-2xl font-bold text-text-primary">{child?.name}</h1>
          <p className="text-text-secondary text-sm">{child?.department} · Roll: {child?.rollNo} · GPA: {child?.gpa}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard title="Attendance" value="88%" icon={FiClipboard} color="success" />
        <StatsCard title="GPA" value={child?.gpa} change="Above average" trend="up" icon={FiTrendingUp} color="primary" />
        <StatsCard title="Fee Due" value={formatCurrency(childFees?.dueAmount || 0)} icon={FiDollarSign} color={childFees?.dueAmount > 0 ? 'warning' : 'success'} />
        <StatsCard title="Notices" value={data.notices.length} icon={FiBell} color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Academic Progress" subtitle="GPA trend" />
          <LineChartComponent
            data={progressData}
            lines={[{ dataKey: 'value', stroke: '#2563EB', name: 'GPA' }]}
            height={250}
          />
        </Card>

        <Card>
          <CardHeader title="Recent Results" />
          <div className="space-y-3">
            {childResults.map((r) => (
              <div key={r.id} className="flex justify-between items-center p-3 rounded-xl bg-background">
                <div>
                  <p className="text-sm font-medium">{r.courseName}</p>
                  <p className="text-xs text-text-secondary">Grade: {r.grade}</p>
                </div>
                <Badge status={r.status}>{r.marks}/{r.totalMarks}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Fee Details" />
          {childFees && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="p-3 rounded-xl bg-background text-center">
                  <p className="text-xs text-text-secondary">Total</p>
                  <p className="font-bold">{formatCurrency(childFees.totalAmount)}</p>
                </div>
                <div className="p-3 rounded-xl bg-background text-center">
                  <p className="text-xs text-text-secondary">Paid</p>
                  <p className="font-bold text-success">{formatCurrency(childFees.paidAmount)}</p>
                </div>
                <div className="p-3 rounded-xl bg-background text-center">
                  <p className="text-xs text-text-secondary">Due</p>
                  <p className="font-bold text-danger">{formatCurrency(childFees.dueAmount)}</p>
                </div>
              </div>
              <Badge status={childFees.status} dot>{childFees.status}</Badge>
            </div>
          )}
        </Card>

        <Card>
          <CardHeader title="Teacher Messages" />
          <div className="space-y-3">
            {[
              { from: 'Prof. Anderson', msg: 'Emily is performing well in Data Structures.', date: '2 days ago' },
              { from: 'Dr. Mitchell', msg: 'Please ensure fee payment before deadline.', date: '5 days ago' },
              { from: 'Prof. Chen', msg: 'Assignment submission pending for Web Dev.', date: '1 week ago' },
            ].map((msg, i) => (
              <div key={i} className="p-3 rounded-xl bg-background flex gap-3">
                <FiMessageSquare className="text-primary shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-medium">{msg.from}</p>
                  <p className="text-xs text-text-secondary mt-0.5">{msg.msg}</p>
                  <p className="text-xs text-text-secondary/70 mt-1">{msg.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title="Notices" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {data.notices.slice(0, 4).map((n) => (
            <div key={n.id} className="p-3 rounded-xl bg-background">
              <p className="text-sm font-medium">{n.title}</p>
              <p className="text-xs text-text-secondary mt-1">{formatDate(n.date)}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
