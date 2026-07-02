import CrudModule, { Badge } from '../../components/common/CrudModule'
import Avatar from '../../components/common/Avatar'
import { DEPARTMENTS } from '../../utils/constants'

const columns = [
  {
    key: 'name',
    label: 'Faculty',
    render: (row) => (
      <div className="flex items-center gap-3">
        <Avatar name={row.name} size="sm" />
        <div>
          <p className="font-medium">{row.name}</p>
          <p className="text-xs text-text-secondary">{row.employeeId}</p>
        </div>
      </div>
    ),
  },
  { key: 'department', label: 'Department' },
  { key: 'designation', label: 'Designation' },
  { key: 'qualification', label: 'Qualification' },
  { key: 'experience', label: 'Experience', render: (row) => `${row.experience} yrs` },
  { key: 'status', label: 'Status', render: (row) => <Badge status={row.status} dot /> },
]

const filters = [
  { key: 'department', label: 'Department', options: DEPARTMENTS.map((d) => ({ value: d, label: d })) },
  { key: 'status', label: 'Status', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
]

const formFields = [
  { name: 'name', label: 'Full Name', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'phone', label: 'Phone' },
  { name: 'employeeId', label: 'Employee ID', required: true },
  { name: 'department', label: 'Department', type: 'select', required: true, options: DEPARTMENTS.map((d) => ({ value: d, label: d })) },
  { name: 'designation', label: 'Designation', required: true },
  { name: 'qualification', label: 'Qualification' },
  { name: 'experience', label: 'Experience (years)', type: 'number' },
  { name: 'specialization', label: 'Specialization' },
  { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
]

export default function FacultyPage() {
  return (
    <CrudModule
      title="Faculty Management"
      subtitle="Manage faculty members and staff"
      collection="faculty"
      entityName="Faculty"
      columns={columns}
      searchFields={['name', 'email', 'employeeId', 'department']}
      filters={filters}
      formFields={formFields}
      defaultValues={{ status: 'active', experience: 0 }}
    />
  )
}
