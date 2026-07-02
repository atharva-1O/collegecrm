import { useAuth } from '../../context/AuthContext'
import { ROLES, DEPARTMENTS } from '../../utils/constants'
import { filterByFacultyCourses, filterByStudent } from '../../utils/roleAccess'
import CrudModule, { Badge } from '../../components/common/CrudModule'
import { formatDate } from '../../utils/helpers'

const columns = [
  { key: 'courseName', label: 'Course' },
  { key: 'subject', label: 'Subject' },
  { key: 'faculty', label: 'Faculty' },
  { key: 'day', label: 'Day' },
  { key: 'timeSlot', label: 'Time' },
  { key: 'classroom', label: 'Classroom' },
  { key: 'topic', label: 'Topic' },
  { key: 'deadline', label: 'Deadline', render: (row) => formatDate(row.deadline) },
  { key: 'type', label: 'Type', render: (row) => <Badge variant="primary">{row.type}</Badge> },
]

const filters = [
  { key: 'day', label: 'Day', options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((d) => ({ value: d, label: d })) },
  { key: 'department', label: 'Department', options: DEPARTMENTS.map((d) => ({ value: d, label: d })) },
]

const formFields = [
  { name: 'courseName', label: 'Course Name', required: true },
  { name: 'subject', label: 'Subject', required: true },
  { name: 'faculty', label: 'Faculty', required: true },
  { name: 'day', label: 'Day', type: 'select', required: true, options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((d) => ({ value: d, label: d })) },
  { name: 'timeSlot', label: 'Time Slot', required: true },
  { name: 'classroom', label: 'Classroom', required: true },
  { name: 'topic', label: 'Topic' },
  { name: 'deadline', label: 'Deadline', type: 'date' },
  { name: 'department', label: 'Department', type: 'select', options: DEPARTMENTS.map((d) => ({ value: d, label: d })) },
  { name: 'type', label: 'Type', type: 'select', options: [
    { value: 'Lecture', label: 'Lecture' },
    { value: 'Lab', label: 'Lab' },
    { value: 'Tutorial', label: 'Tutorial' },
  ] },
]

export default function TimetablePage() {
  const { user } = useAuth()
  const isStudent = user?.role === ROLES.STUDENT

  const dataFilter = (items, { user: u, data }) => {
    if (u?.role === ROLES.FACULTY) {
      return filterByFacultyCourses(items, 'courseId', data.courses, u)
    }
    if (u?.role === ROLES.STUDENT) {
      const student = data.students.find((s) => s.id === u.studentId)
      if (student) {
        return items.filter((t) => t.department === student.department)
      }
    }
    return items
  }

  return (
    <CrudModule
      title="Timetable"
      subtitle="Class schedules with subjects, faculty, and deadlines"
      collection="timetable"
      entityName="Schedule"
      columns={columns}
      searchFields={['courseName', 'subject', 'faculty', 'classroom', 'topic', 'day']}
      filters={filters}
      formFields={formFields}
      defaultValues={{ type: 'Lecture', duration: '1 hr' }}
      sortBy="day"
      dataFilter={dataFilter}
      readOnly={isStudent}
    />
  )
}
