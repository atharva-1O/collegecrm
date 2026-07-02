import CrudModule, { Badge } from '../../components/common/CrudModule'
import Avatar from '../../components/common/Avatar'
import { DEPARTMENTS, STATUS_OPTIONS } from '../../utils/constants'

const columns = [
  {
    key: 'name',
    label: 'Student',
    render: (row) => (
      <div className="flex items-center gap-3">
        <Avatar name={row.name} size="sm" />
        <div>
          <p className="font-medium">{row.name}</p>
          <p className="text-xs text-text-secondary">{row.rollNo} · {row.id}</p>
        </div>
      </div>
    ),
  },
  { key: 'email', label: 'Email' },
  { key: 'department', label: 'Department' },
  { key: 'year', label: 'Year', render: (row) => `Year ${row.year}` },
  { key: 'gpa', label: 'GPA' },
  { key: 'status', label: 'Status', render: (row) => <Badge status={row.status} dot /> },
]

const filters = [
  {
    key: 'department',
    label: 'Department',
    options: DEPARTMENTS.map((d) => ({ value: d, label: d })),
  },
  {
    key: 'status',
    label: 'Status',
    options: STATUS_OPTIONS.map((s) => ({ value: s.value, label: s.label })),
  },
]

const formFields = [
  { name: 'name', label: 'Full Name', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'phone', label: 'Phone' },
  { name: 'rollNo', label: 'Roll Number', required: true },
  { name: 'department', label: 'Department', type: 'select', required: true, options: DEPARTMENTS.map((d) => ({ value: d, label: d })) },
  { name: 'year', label: 'Year', type: 'number', required: true },
  { name: 'semester', label: 'Semester', type: 'number' },
  { name: 'gpa', label: 'GPA' },
  { name: 'status', label: 'Status', type: 'select', options: STATUS_OPTIONS.map((s) => ({ value: s.value, label: s.label })) },
]

export default function StudentsPage() {
  return (
    <CrudModule
      title="Student Management"
      subtitle="Manage all enrolled students (sorted A→Z)"
      collection="students"
      entityName="Student"
      columns={columns}
      searchFields={['name', 'email', 'rollNo', 'department', 'id']}
      filters={filters}
      formFields={formFields}
      defaultValues={{ status: 'active', year: 1, semester: 1 }}
      sortBy="name"
    />
  )
}
