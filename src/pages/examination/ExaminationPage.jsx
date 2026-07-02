import { useAuth } from '../../context/AuthContext'
import { ROLES } from '../../utils/constants'
import CrudModule, { Badge } from '../../components/common/CrudModule'

const columns = [
  { key: 'title', label: 'Exam' },
  { key: 'courseName', label: 'Course' },
  { key: 'type', label: 'Type', render: (row) => <Badge variant="primary">{row.type}</Badge> },
  { key: 'date', label: 'Date', render: (row) => new Date(row.date).toLocaleDateString('en-IN') },
  { key: 'duration', label: 'Duration' },
  { key: 'totalMarks', label: 'Marks' },
  { key: 'status', label: 'Status', render: (row) => <Badge status={row.status} dot /> },
]

const filters = [
  { key: 'type', label: 'Type', options: [{ value: 'Midterm', label: 'Midterm' }, { value: 'Final', label: 'Final' }, { value: 'Quiz', label: 'Quiz' }] },
  { key: 'status', label: 'Status', options: [
    { value: 'scheduled', label: 'Scheduled' },
    { value: 'ongoing', label: 'Ongoing' },
    { value: 'completed', label: 'Completed' },
  ] },
]

const formFields = [
  { name: 'title', label: 'Exam Title', required: true },
  { name: 'courseName', label: 'Course', required: true },
  { name: 'type', label: 'Type', type: 'select', required: true, options: [
    { value: 'Midterm', label: 'Midterm' },
    { value: 'Final', label: 'Final' },
    { value: 'Quiz', label: 'Quiz' },
  ] },
  { name: 'date', label: 'Date', type: 'date', required: true },
  { name: 'duration', label: 'Duration', required: true },
  { name: 'totalMarks', label: 'Total Marks', type: 'number', required: true },
  { name: 'room', label: 'Room' },
  { name: 'invigilator', label: 'Invigilator' },
  { name: 'status', label: 'Status', type: 'select', options: [
    { value: 'scheduled', label: 'Scheduled' },
    { value: 'ongoing', label: 'Ongoing' },
    { value: 'completed', label: 'Completed' },
  ] },
]

export default function ExaminationPage() {
  const { user } = useAuth()
  const isStudent = user?.role === ROLES.STUDENT

  const dataFilter = (items, { user: u, data }) => {
    if (u?.role === ROLES.FACULTY) {
      return items.filter((e) => e.facultyId === u.facultyId)
    }
    if (u?.role === ROLES.STUDENT) {
      const student = data.students.find((s) => s.id === u.studentId)
      if (student) {
        const deptCourseIds = data.courses.filter((c) => c.departmentId === student.departmentId).map((c) => c.id)
        return items.filter((e) => deptCourseIds.includes(e.courseId))
      }
    }
    return items
  }

  return (
    <CrudModule
      title="Examination"
      subtitle={isStudent ? 'View your scheduled exams' : 'Schedule and manage examinations'}
      collection="exams"
      entityName="Exam"
      columns={columns}
      searchFields={['title', 'courseName', 'invigilator']}
      filters={filters}
      formFields={formFields}
      defaultValues={{ status: 'scheduled', totalMarks: 100 }}
      sortBy="title"
      dataFilter={dataFilter}
      readOnly={isStudent}
    />
  )
}
