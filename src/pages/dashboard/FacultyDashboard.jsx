import { useState, useEffect, useMemo } from 'react'
import { FiClock, FiClipboard, FiFileText, FiTrendingUp, FiBell } from 'react-icons/fi'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import StatsCard from '../../components/common/StatsCard'
import Card, { CardHeader } from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import { PageLoader } from '../../components/common/Loader'
import BarChartComponent from '../../components/charts/BarChart'
import PieChartComponent from '../../components/charts/PieChart'
import { formatDate, CHART_COLORS, cn } from '../../utils/helpers'

export default function FacultyDashboard() {
  const { data } = useData()
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [selectedStudent, setSelectedStudent] = useState(null)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [])

  const myCourses = useMemo(() =>
    data.courses.filter((c) => c.instructorId === user?.facultyId || c.instructor === user?.name),
  [data.courses, user])

  const myCourseIds = myCourses.map((c) => c.id)

  const myAssignments = data.assignments.filter((a) => myCourseIds.includes(a.courseId))
  const todayClasses = data.timetable.filter((t) => myCourseIds.includes(t.courseId))
  const myStudents = useMemo(() => {
    const deptIds = [...new Set(myCourses.map((c) => c.departmentId))]
    return data.students.filter((s) => deptIds.includes(s.departmentId))
  }, [data.students, myCourses])

  const selectedStudentData = selectedStudent
    ? data.students.find((s) => s.id === selectedStudent)
    : null

  const studentAttendance = selectedStudent
    ? data.attendance.filter((a) => a.studentId === selectedStudent && myCourseIds.includes(a.courseId))
    : []

  const studentAssignments = selectedStudent
    ? myAssignments
    : []

  const studentResults = selectedStudent
    ? data.results.filter((r) => r.studentId === selectedStudent && myCourseIds.includes(r.courseId))
    : []

  const attendanceStats = useMemo(() => {
    const relevant = data.attendance.filter((a) => myCourseIds.includes(a.courseId))
    const present = relevant.filter((a) => a.status === 'present').length
    const total = relevant.length || 1
    return { pct: Math.round((present / total) * 100), present, total: relevant.length }
  }, [data.attendance, myCourseIds])

  const assignmentStats = useMemo(() => [
    { name: 'Pending', value: myAssignments.filter((a) => a.status === 'pending').length },
    { name: 'In Progress', value: myAssignments.filter((a) => a.status === 'in_progress').length },
    { name: 'Submitted', value: myAssignments.filter((a) => a.status === 'submitted').length },
    { name: 'Reviewed', value: myAssignments.filter((a) => a.status === 'reviewed').length },
  ], [myAssignments])

  const performanceData = useMemo(() => {
    const myResults = data.results.filter((r) => myCourseIds.includes(r.courseId))
    return ['A', 'B', 'C', 'D', 'F'].map((grade) => ({
      name: grade,
      value: myResults.filter((r) => r.grade === grade).length,
    }))
  }, [data.results, myCourseIds])

  const studentPerformancePie = useMemo(() => {
    if (!selectedStudent) return []
    return studentResults.map((r) => ({
      name: r.courseName.split(' ').slice(0, 2).join(' '),
      value: r.marks,
    }))
  }, [selectedStudent, studentResults])

  if (loading) return <PageLoader />

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Good morning, {user?.name?.split(' ').slice(-1)[0]}!</h1>
        <p className="text-text-secondary text-sm mt-1">{user?.department} · Faculty Portal · {myCourses.length} assigned courses</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatsCard title="Today's Lectures" value={todayClasses.length} icon={FiClock} color="primary" />
        <StatsCard title="Active Assignments" value={myAssignments.filter((a) => a.status !== 'reviewed').length} icon={FiFileText} color="warning" />
        <StatsCard title="Attendance Rate" value={`${attendanceStats.pct}%`} change={`${attendanceStats.present}/${attendanceStats.total} records`} icon={FiClipboard} color="success" />
        <StatsCard title="Assigned Courses" value={myCourses.length} icon={FiTrendingUp} color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Attendance Analytics" subtitle="Your subjects" />
          <PieChartComponent
            data={[
              { name: 'Present', value: data.attendance.filter((a) => myCourseIds.includes(a.courseId) && a.status === 'present').length },
              { name: 'Absent', value: data.attendance.filter((a) => myCourseIds.includes(a.courseId) && a.status === 'absent').length },
              { name: 'Late', value: data.attendance.filter((a) => myCourseIds.includes(a.courseId) && a.status === 'late').length },
            ]}
            height={250}
            colors={[CHART_COLORS.success, CHART_COLORS.danger, CHART_COLORS.warning]}
          />
        </Card>

        <Card>
          <CardHeader title="Assignment Status" subtitle="Kanban overview" />
          <BarChartComponent data={assignmentStats} height={250} color={CHART_COLORS.primary} />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Results Distribution" subtitle="Grade breakdown for your courses" />
          <BarChartComponent data={performanceData} height={250} color={CHART_COLORS.purple} />
        </Card>

        <Card>
          <CardHeader title="Student Performance" subtitle="Select a student to view details" />
          <div className="flex flex-wrap gap-2 mb-4 max-h-24 overflow-y-auto">
            {myStudents.slice(0, 12).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedStudent(selectedStudent === s.id ? null : s.id)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
                  selectedStudent === s.id
                    ? 'bg-primary text-white border-primary'
                    : 'bg-background border-border text-text-secondary hover:border-primary hover:bg-blue-50 dark:hover:bg-blue-900/10'
                )}
              >
                {s.name.split(' ')[0]}
              </button>
            ))}
          </div>
          {selectedStudentData ? (
            <div className="space-y-4">
              <div className="p-3 rounded-xl bg-background">
                <p className="font-medium">{selectedStudentData.name}</p>
                <p className="text-xs text-text-secondary">{selectedStudentData.rollNo} · GPA: {selectedStudentData.gpa}</p>
              </div>
              {studentPerformancePie.length > 0 && (
                <PieChartComponent data={studentPerformancePie} height={180} />
              )}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded-lg bg-background">
                  <p className="text-lg font-bold text-primary">{studentAttendance.filter((a) => a.status === 'present').length}</p>
                  <p className="text-xs text-text-secondary">Present</p>
                </div>
                <div className="p-2 rounded-lg bg-background">
                  <p className="text-lg font-bold text-warning">{studentAssignments.length}</p>
                  <p className="text-xs text-text-secondary">Assignments</p>
                </div>
                <div className="p-2 rounded-lg bg-background">
                  <p className="text-lg font-bold text-success">{studentResults.length}</p>
                  <p className="text-xs text-text-secondary">Results</p>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-text-secondary text-center py-6">Select a student above to view their performance</p>
          )}
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Today's Lectures" />
          <div className="space-y-3">
            {todayClasses.slice(0, 4).map((tt) => (
              <div key={tt.id} className="flex items-center gap-4 p-4 rounded-xl bg-background hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <FiClock className="text-primary text-xl" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{tt.courseName}</p>
                  <p className="text-sm text-text-secondary">{tt.timeSlot} · {tt.classroom || tt.room} · {tt.topic}</p>
                </div>
                <Badge variant="primary">{tt.day}</Badge>
              </div>
            ))}
            {todayClasses.length === 0 && <p className="text-sm text-text-secondary py-4">No lectures scheduled</p>}
          </div>
        </Card>

        <Card>
          <CardHeader title="Notices" />
          <div className="space-y-3">
            {data.notices.filter((n) => n.targetAudience === 'all' || n.targetAudience === 'faculty').slice(0, 5).map((n) => (
              <div key={n.id} className="p-3 rounded-xl bg-background flex gap-3 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-colors">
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
