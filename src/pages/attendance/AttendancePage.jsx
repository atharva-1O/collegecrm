import { useMemo } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { ROLES, DEPARTMENTS } from '../../utils/constants'
import { filterByFacultyCourses, filterByStudent } from '../../utils/roleAccess'
import CrudModule, { Badge } from '../../components/common/CrudModule'
import { formatDate } from '../../utils/helpers'

const columns = [
  { key: 'studentName', label: 'Student' },
  { key: 'courseName', label: 'Subject' },
  { key: 'department', label: 'Department' },
  { key: 'date', label: 'Date', render: (row) => formatDate(row.date) },
  { key: 'status', label: 'Status', render: (row) => <Badge status={row.status} dot /> },
  { key: 'markedBy', label: 'Marked By' },
]

const formFields = [
  { name: 'studentName', label: 'Student Name', required: true },
  { name: 'courseName', label: 'Subject', required: true },
  { name: 'department', label: 'Department', type: 'select', options: DEPARTMENTS.map((d) => ({ value: d, label: d })) },
  { name: 'date', label: 'Date', type: 'date', required: true },
  { name: 'status', label: 'Status', type: 'select', required: true, options: [
    { value: 'present', label: 'Present' },
    { value: 'absent', label: 'Absent' },
    { value: 'late', label: 'Late' },
  ] },
  { name: 'markedBy', label: 'Marked By' },
]

export default function AttendancePage() {
  const { user } = useAuth()
  const { data } = useData()
  const isStudent = user?.role === ROLES.STUDENT

  const subjectOptions = useMemo(() =>
    [...new Set(data.attendance.map((a) => a.courseName))].filter(Boolean).sort()
      .map((s) => ({ value: s, label: s })),
  [data.attendance])

  const dateOptions = useMemo(() =>
    [...new Set(data.attendance.map((a) => a.date?.split('T')[0]))].filter(Boolean).sort().reverse()
      .slice(0, 12)
      .map((d) => ({ value: d, label: formatDate(d) })),
  [data.attendance])

  const filters = [
    { key: 'status', label: 'Status', options: [
      { value: 'present', label: 'Present' },
      { value: 'absent', label: 'Absent' },
      { value: 'late', label: 'Late' },
    ] },
    { key: 'department', label: 'Department', options: DEPARTMENTS.map((d) => ({ value: d, label: d })) },
    { key: 'courseName', label: 'Subject', options: subjectOptions },
    { key: 'dateKey', label: 'Date', options: dateOptions },
  ]

  const dataFilter = (items, { user: u, data: d }) => {
    let result = items.map((item) => ({
      ...item,
      dateKey: item.date?.split('T')[0] || '',
    }))
    if (u?.role === ROLES.STUDENT) {
      result = filterByStudent(result, 'studentId', u)
    } else if (u?.role === ROLES.FACULTY) {
      result = filterByFacultyCourses(result, 'courseId', d.courses, u)
    }
    return result
  }

  return (
    <CrudModule
      title="Attendance"
      subtitle={
        isStudent ? 'View your attendance records' :
        user?.role === ROLES.FACULTY ? 'Manage attendance for your assigned subjects' :
        'Track and manage student attendance'
      }
      collection="attendance"
      entityName="Attendance Record"
      columns={columns}
      searchFields={['studentName', 'courseName', 'markedBy', 'department']}
      filters={filters}
      formFields={formFields}
      defaultValues={{ status: 'present', markedBy: user?.name }}
      sortBy="studentName"
      dataFilter={dataFilter}
      readOnly={isStudent}
    />
  )
}
