import CrudModule, { Badge } from '../../components/common/CrudModule'

const columns = [
  { key: 'title', label: 'Assignment' },
  { key: 'courseName', label: 'Course' },
  { key: 'dueDate', label: 'Due Date', render: (row) => new Date(row.dueDate).toLocaleDateString() },
  { key: 'totalMarks', label: 'Marks' },
  { key: 'submissions', label: 'Submissions', render: (row) => `${row.submissions}/${row.totalStudents}` },
  { key: 'status', label: 'Status', render: (row) => <Badge status={row.status} dot /> },
]

const filters = [
  { key: 'status', label: 'Status', options: [{ value: 'active', label: 'Active' }, { value: 'completed', label: 'Completed' }, { value: 'draft', label: 'Draft' }] },
]

const formFields = [
  { name: 'title', label: 'Title', required: true },
  { name: 'courseName', label: 'Course', required: true },
  { name: 'description', label: 'Description', type: 'textarea' },
  { name: 'dueDate', label: 'Due Date', type: 'date', required: true },
  { name: 'totalMarks', label: 'Total Marks', type: 'number', required: true },
  { name: 'createdBy', label: 'Created By' },
  { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'completed', label: 'Completed' }, { value: 'draft', label: 'Draft' }] },
]

export default function AssignmentsPage() {
  return (
    <CrudModule
      title="Assignments"
      subtitle="Create and manage course assignments"
      collection="assignments"
      entityName="Assignment"
      columns={columns}
      searchFields={['title', 'courseName', 'createdBy']}
      filters={filters}
      formFields={formFields}
      defaultValues={{ status: 'active', totalMarks: 100, submissions: 0, totalStudents: 30 }}
    />
  )
}
