import { useAuth } from '../../context/AuthContext'
import { ROLES, DEPARTMENTS } from '../../utils/constants'
import { filterByStudent } from '../../utils/roleAccess'
import CrudModule, { Badge } from '../../components/common/CrudModule'
import { formatCurrency } from '../../utils/helpers'

const columns = [
  { key: 'studentName', label: 'Student' },
  { key: 'department', label: 'Department' },
  { key: 'semester', label: 'Semester', render: (row) => `Sem ${row.semester}` },
  { key: 'totalAmount', label: 'Total', render: (row) => formatCurrency(row.totalAmount) },
  { key: 'paidAmount', label: 'Paid', render: (row) => formatCurrency(row.paidAmount) },
  { key: 'dueAmount', label: 'Due', render: (row) => formatCurrency(row.dueAmount) },
  { key: 'status', label: 'Status', render: (row) => <Badge status={row.status} dot /> },
]

const filters = [
  { key: 'department', label: 'Department', options: DEPARTMENTS.map((d) => ({ value: d, label: d })) },
  { key: 'semester', label: 'Semester', options: [1, 2, 3, 4, 5, 6, 7, 8].map((s) => ({ value: String(s), label: `Semester ${s}` })) },
  { key: 'status', label: 'Status', options: [
    { value: 'paid', label: 'Paid' },
    { value: 'partial', label: 'Partial' },
    { value: 'pending', label: 'Pending' },
    { value: 'overdue', label: 'Overdue' },
  ] },
]

const formFields = [
  { name: 'studentName', label: 'Student Name', required: true },
  { name: 'department', label: 'Department', type: 'select', required: true, options: DEPARTMENTS.map((d) => ({ value: d, label: d })) },
  { name: 'semester', label: 'Semester', type: 'number', required: true },
  { name: 'totalAmount', label: 'Total Amount (₹)', type: 'number', required: true },
  { name: 'paidAmount', label: 'Paid Amount (₹)', type: 'number' },
  { name: 'dueAmount', label: 'Due Amount (₹)', type: 'number' },
  { name: 'dueDate', label: 'Due Date', type: 'date' },
  { name: 'paymentMethod', label: 'Payment Method', type: 'select', options: [
    { value: 'UPI', label: 'UPI' },
    { value: 'Net Banking', label: 'Net Banking' },
    { value: 'Debit Card', label: 'Debit Card' },
    { value: 'Scholarship', label: 'Scholarship' },
  ] },
  { name: 'status', label: 'Status', type: 'select', options: [
    { value: 'paid', label: 'Paid' },
    { value: 'partial', label: 'Partial' },
    { value: 'pending', label: 'Pending' },
    { value: 'overdue', label: 'Overdue' },
  ] },
]

export default function FeesPage() {
  const { user } = useAuth()
  const isStudent = user?.role === ROLES.STUDENT

  const dataFilter = (items, { user: u }) => {
    if (u?.role === ROLES.STUDENT) {
      return filterByStudent(items, 'studentId', u)
    }
    return items
  }

  return (
    <CrudModule
      title="Fee Management"
      subtitle={isStudent ? 'View your fee payment status' : 'Track fee payments and dues (₹ INR)'}
      collection="fees"
      entityName="Fee Record"
      columns={columns}
      searchFields={['studentName', 'department']}
      filters={filters}
      formFields={formFields}
      defaultValues={{ status: 'pending', paidAmount: 0 }}
      sortBy="studentName"
      dataFilter={dataFilter}
      readOnly={isStudent}
    />
  )
}
