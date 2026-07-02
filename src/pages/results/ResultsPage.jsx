import CrudModule, { Badge } from '../../components/common/CrudModule'

const columns = [
  { key: 'studentName', label: 'Student' },
  { key: 'courseName', label: 'Course' },
  { key: 'examName', label: 'Exam' },
  { key: 'marks', label: 'Marks', render: (row) => `${row.marks}/${row.totalMarks}` },
  { key: 'grade', label: 'Grade', render: (row) => <Badge variant="primary">{row.grade}</Badge> },
  { key: 'status', label: 'Result', render: (row) => <Badge status={row.status} dot /> },
]

const filters = [
  { key: 'status', label: 'Result', options: [{ value: 'pass', label: 'Pass' }, { value: 'fail', label: 'Fail' }] },
  { key: 'grade', label: 'Grade', options: ['A', 'B', 'C', 'D', 'F'].map((g) => ({ value: g, label: g })) },
]

const formFields = [
  { name: 'studentName', label: 'Student Name', required: true },
  { name: 'courseName', label: 'Course', required: true },
  { name: 'examName', label: 'Exam', required: true },
  { name: 'marks', label: 'Marks Obtained', type: 'number', required: true },
  { name: 'totalMarks', label: 'Total Marks', type: 'number', required: true },
  { name: 'grade', label: 'Grade', type: 'select', options: ['A', 'B', 'C', 'D', 'F'].map((g) => ({ value: g, label: g })) },
  { name: 'semester', label: 'Semester', type: 'number' },
  { name: 'status', label: 'Status', type: 'select', options: [{ value: 'pass', label: 'Pass' }, { value: 'fail', label: 'Fail' }] },
]

export default function ResultsPage() {
  return (
    <CrudModule
      title="Results"
      subtitle="View and manage examination results"
      collection="results"
      entityName="Result"
      columns={columns}
      searchFields={['studentName', 'courseName', 'examName']}
      filters={filters}
      formFields={formFields}
      defaultValues={{ status: 'pass', totalMarks: 100 }}
    />
  )
}
