import CrudModule, { Badge } from '../../components/common/CrudModule'
import Avatar from '../../components/common/Avatar'
import { DEPARTMENTS } from '../../utils/constants'

const columns = [
  {
    key: 'name',
    label: 'Student',
    render: (row) => (
      <div className="flex items-center gap-3">
        <Avatar name={row.name} size="sm" />
        <div>
          <p className="font-medium">{row.name}</p>
          <p className="text-xs text-text-secondary">{row.rollNo}</p>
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
    options: [
      { value: 'active', label: 'Active' },
      { value: 'inactive', label: 'Inactive' },
      { value: 'pending', label: 'Pending' },
    ],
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
  { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }, { value: 'pending', label: 'Pending' }] },
]

export default function StudentsPage() {
  return (
    <CrudModule
      title="Student Management"
      subtitle="Manage all enrolled students"
      collection="students"
      entityName="Student"
      columns={columns}
      searchFields={['name', 'email', 'rollNo', 'department']}
      filters={filters}
      formFields={formFields}
      defaultValues={{ status: 'active', year: 1, semester: 1 }}
    />
  )
}
