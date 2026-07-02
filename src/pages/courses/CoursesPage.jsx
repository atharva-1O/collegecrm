import CrudModule, { Badge } from '../../components/common/CrudModule'
import { DEPARTMENTS } from '../../utils/constants'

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
  { key: 'status', label: 'Status', options: [{ value: 'active', label: 'Active' }, { value: 'scheduled', label: 'Scheduled' }, { value: 'completed', label: 'Completed' }] },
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
  { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'scheduled', label: 'Scheduled' }, { value: 'completed', label: 'Completed' }] },
]

export default function CoursesPage() {
  return (
    <CrudModule
      title="Courses"
      subtitle="Manage academic courses and curriculum"
      collection="courses"
      entityName="Course"
      columns={columns}
      searchFields={['title', 'code', 'instructor', 'department']}
      filters={filters}
      formFields={formFields}
      defaultValues={{ status: 'active', credits: 3, capacity: 60, enrolled: 0 }}
    />
  )
}
