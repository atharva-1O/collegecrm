import { useState, useEffect } from 'react'
import { FiDownload, FiFileText, FiBarChart2, FiUsers, FiDollarSign } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { useData } from '../../context/DataContext'
import PageHeader from '../../components/common/PageHeader'
import Card, { CardHeader } from '../../components/common/Card'
import Button from '../../components/common/Button'
import StatsCard from '../../components/common/StatsCard'
import { PageLoader } from '../../components/common/Loader'
import BarChartComponent from '../../components/charts/BarChart'
import PieChartComponent from '../../components/charts/PieChart'
import { formatCurrency, CHART_COLORS } from '../../utils/helpers'

const reportTypes = [
  { id: 'enrollment', label: 'Enrollment Report', icon: FiUsers, color: 'primary' },
  { id: 'attendance', label: 'Attendance Report', icon: FiBarChart2, color: 'success' },
  { id: 'fees', label: 'Fee Collection Report', icon: FiDollarSign, color: 'warning' },
  { id: 'academic', label: 'Academic Performance', icon: FiFileText, color: 'purple' },
]

export default function ReportsPage() {
  const { data } = useData()
  const [loading, setLoading] = useState(true)
  const [activeReport, setActiveReport] = useState('enrollment')

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  const handleExport = () => {
    toast.success('Report exported successfully (demo)')
  }

  if (loading) return <PageLoader />

  const enrollmentData = data.departments.map((d) => ({
    name: d.code,
    value: data.students.filter((s) => s.departmentId === d.id).length,
  }))

  const attendanceData = [
    { name: 'Week 1', present: 92, absent: 8 },
    { name: 'Week 2', present: 88, absent: 12 },
    { name: 'Week 3', present: 95, absent: 5 },
    { name: 'Week 4', present: 90, absent: 10 },
  ]

  const feeData = [
    { name: 'Paid', value: data.fees.filter((f) => f.status === 'paid').length },
    { name: 'Partial', value: data.fees.filter((f) => f.status === 'partial').length },
    { name: 'Pending', value: data.fees.filter((f) => f.status === 'pending').length },
    { name: 'Overdue', value: data.fees.filter((f) => f.status === 'overdue').length },
  ]

  const gradeData = [
    { name: 'A', value: data.results.filter((r) => r.grade === 'A').length },
    { name: 'B', value: data.results.filter((r) => r.grade === 'B').length },
    { name: 'C', value: data.results.filter((r) => r.grade === 'C').length },
    { name: 'D', value: data.results.filter((r) => r.grade === 'D').length },
    { name: 'F', value: data.results.filter((r) => r.grade === 'F').length },
  ]

  const totalCollected = data.fees.reduce((s, f) => s + f.paidAmount, 0)
  const chartColors = [CHART_COLORS.primary, CHART_COLORS.warning, CHART_COLORS.danger, CHART_COLORS.secondary]

  return (
    <div className="space-y-6">
      <PageHeader title="Reports & Analytics" subtitle="Generate and export institutional reports">
        <Button variant="outline" icon={<FiDownload />} onClick={handleExport}>Export PDF</Button>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard title="Total Students" value={data.students.length} icon={FiUsers} color="primary" />
        <StatsCard title="Total Faculty" value={data.faculty.length} icon={FiUsers} color="success" />
        <StatsCard title="Fee Collected" value={formatCurrency(totalCollected)} icon={FiDollarSign} color="warning" />
        <StatsCard title="Pass Rate" value={`${Math.round((data.results.filter((r) => r.status === 'pass').length / (data.results.length || 1)) * 100)}%`} icon={FiBarChart2} color="purple" />
      </div>

      <div className="flex flex-wrap gap-2">
        {reportTypes.map((rt) => {
          const Icon = rt.icon
          return (
            <button
              key={rt.id}
              type="button"
              onClick={() => setActiveReport(rt.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all border ${
                activeReport === rt.id
                  ? 'bg-primary text-white border-primary'
                  : 'bg-card border-border text-text-secondary hover:border-primary hover:bg-blue-50 dark:hover:bg-blue-900/10'
              }`}
            >
              <Icon size={16} /> {rt.label}
            </button>
          )
        })}
      </div>

      <Card>
        {activeReport === 'enrollment' && (
          <>
            <CardHeader title="Enrollment by Department" subtitle="Student count per department" />
            <BarChartComponent data={enrollmentData} height={350} color={CHART_COLORS.primary} />
          </>
        )}
        {activeReport === 'attendance' && (
          <>
            <CardHeader title="Weekly Attendance Report" subtitle="Present vs absent trends" />
            <BarChartComponent
              data={attendanceData}
              xKey="name"
              bars={[
                { dataKey: 'present', fill: CHART_COLORS.success, name: 'Present' },
                { dataKey: 'absent', fill: CHART_COLORS.danger, name: 'Absent' },
              ]}
              height={350}
            />
          </>
        )}
        {activeReport === 'fees' && (
          <>
            <CardHeader title="Fee Collection Status" subtitle="Payment status distribution (₹)" />
            <PieChartComponent data={feeData} height={350} colors={chartColors} />
          </>
        )}
        {activeReport === 'academic' && (
          <>
            <CardHeader title="Grade Distribution" subtitle="Overall academic performance" />
            <BarChartComponent data={gradeData} height={350} color={CHART_COLORS.purple} />
          </>
        )}
      </Card>
    </div>
  )
}
