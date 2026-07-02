import { useAuth } from '../../context/AuthContext'
import { ROLES, DEPARTMENTS, STATUS_OPTIONS } from '../../utils/constants'
import CrudModule, { Badge } from '../../components/common/CrudModule'

const columns = [
  { key: 'code', label: 'Code' },
  { key: 'title', label: 'Course Title' },
  { key: 'department', label: 'Department' },
  { key: 'instructor', label: 'Instructor' },
  { key: 'credits', label: 'Credits' },
  { key: 'enrolled', label: 'Enrolled', render: (row) => `${row.enrolled}/${row.capacity}` },
  { key: 'status', label: 'Status', render: (row) => <Badge status={row.status} dot /> },
]

const filters = [
  { key: 'department', label: 'Department', options: DEPARTMENTS.map((d) => ({ value: d, label: d })) },
  { key: 'status', label: 'Status', options: STATUS_OPTIONS.filter((s) => ['active', 'completed', 'inactive'].includes(s.value)).map((s) => ({ value: s.value, label: s.label })) },
]

const formFields = [
  { name: 'code', label: 'Course Code', required: true },
  { name: 'title', label: 'Course Title', required: true },
  { name: 'department', label: 'Department', type: 'select', required: true, options: DEPARTMENTS.map((d) => ({ value: d, label: d })) },
  { name: 'instructor', label: 'Instructor', required: true },
  { name: 'credits', label: 'Credits', type: 'number', required: true },
  { name: 'semester', label: 'Semester', type: 'number' },
  { name: 'year', label: 'Year', type: 'number' },
  { name: 'capacity', label: 'Capacity', type: 'number' },
  { name: 'schedule', label: 'Schedule' },
  { name: 'room', label: 'Room' },
  { name: 'status', label: 'Status', type: 'select', options: STATUS_OPTIONS.filter((s) => ['active', 'completed', 'inactive'].includes(s.value)).map((s) => ({ value: s.value, label: s.label })) },
]

export default function CoursesPage() {
  const { user } = useAuth()
  const isStudent = user?.role === ROLES.STUDENT

  const dataFilter = (items, { user: u, data }) => {
    if (u?.role === ROLES.FACULTY) {
      return items.filter((c) => c.instructorId === u.facultyId || c.instructor === u.name)
    }
    if (u?.role === ROLES.STUDENT) {
      const student = data.students.find((s) => s.id === u.studentId)
      if (student) {
        return items.filter((c) => c.departmentId === student.departmentId)
      }
    }
    return items
  }

  return (
    <CrudModule
      title="Courses"
      subtitle={isStudent ? 'Your enrolled department courses' : 'Manage academic courses and curriculum'}
      collection="courses"
      entityName="Course"
      columns={columns}
      searchFields={['title', 'code', 'instructor', 'department']}
      filters={filters}
      formFields={formFields}
      defaultValues={{ status: 'active', credits: 3, capacity: 60, enrolled: 0 }}
      sortBy="title"
      dataFilter={dataFilter}
      readOnly={isStudent}
    />
  )
}
