import CrudModule, { Badge } from '../../components/common/CrudModule'

const columns = [
  { key: 'studentName', label: 'Student' },
  { key: 'courseName', label: 'Course' },
  { key: 'date', label: 'Date', render: (row) => new Date(row.date).toLocaleDateString() },
  { key: 'status', label: 'Status', render: (row) => <Badge status={row.status} dot /> },
  { key: 'markedBy', label: 'Marked By' },
]

const filters = [
  { key: 'status', label: 'Status', options: [{ value: 'present', label: 'Present' }, { value: 'absent', label: 'Absent' }, { value: 'late', label: 'Late' }] },
]

const formFields = [
  { name: 'studentName', label: 'Student Name', required: true },
  { name: 'courseName', label: 'Course', required: true },
  { name: 'date', label: 'Date', type: 'date', required: true },
  { name: 'status', label: 'Status', type: 'select', required: true, options: [{ value: 'present', label: 'Present' }, { value: 'absent', label: 'Absent' }, { value: 'late', label: 'Late' }] },
  { name: 'markedBy', label: 'Marked By' },
]

export default function AttendancePage() {
  return (
    <CrudModule
      title="Attendance"
      subtitle="Track and manage student attendance"
      collection="attendance"
      entityName="Attendance Record"
      columns={columns}
      searchFields={['studentName', 'courseName', 'markedBy']}
      filters={filters}
      formFields={formFields}
      defaultValues={{ status: 'present' }}
    />
  )
}
