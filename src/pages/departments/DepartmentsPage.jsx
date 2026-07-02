import CrudModule, { Badge } from '../../components/common/CrudModule'

const columns = [
  { key: 'name', label: 'Department' },
  { key: 'code', label: 'Code' },
  { key: 'head', label: 'Head of Department' },
  { key: 'facultyCount', label: 'Faculty' },
  { key: 'studentCount', label: 'Students' },
  { key: 'established', label: 'Est.' },
  { key: 'status', label: 'Status', render: (row) => <Badge status={row.status} dot /> },
]

const formFields = [
  { name: 'name', label: 'Department Name', required: true },
  { name: 'code', label: 'Code', required: true },
  { name: 'head', label: 'Head of Department', required: true },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Phone' },
  { name: 'established', label: 'Established Year', type: 'number' },
  { name: 'description', label: 'Description', type: 'textarea' },
  { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
]

export default function DepartmentsPage() {
  return (
    <CrudModule
      title="Departments"
      subtitle="Manage academic departments"
      collection="departments"
      entityName="Department"
      columns={columns}
      searchFields={['name', 'code', 'head']}
      formFields={formFields}
      defaultValues={{ status: 'active', facultyCount: 0, studentCount: 0 }}
    />
  )
}
