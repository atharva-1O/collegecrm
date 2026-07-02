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
  { key: 'status', label: 'Status', options: [{ value: 'paid', label: 'Paid' }, { value: 'partial', label: 'Partial' }, { value: 'pending', label: 'Pending' }, { value: 'overdue', label: 'Overdue' }] },
]

const formFields = [
  { name: 'studentName', label: 'Student Name', required: true },
  { name: 'department', label: 'Department', required: true },
  { name: 'semester', label: 'Semester', type: 'number', required: true },
  { name: 'totalAmount', label: 'Total Amount', type: 'number', required: true },
  { name: 'paidAmount', label: 'Paid Amount', type: 'number' },
  { name: 'dueAmount', label: 'Due Amount', type: 'number' },
  { name: 'dueDate', label: 'Due Date', type: 'date' },
  { name: 'paymentMethod', label: 'Payment Method' },
  { name: 'status', label: 'Status', type: 'select', options: [{ value: 'paid', label: 'Paid' }, { value: 'partial', label: 'Partial' }, { value: 'pending', label: 'Pending' }, { value: 'overdue', label: 'Overdue' }] },
]

export default function FeesPage() {
  return (
    <CrudModule
      title="Fee Management"
      subtitle="Track fee payments and dues"
      collection="fees"
      entityName="Fee Record"
      columns={columns}
      searchFields={['studentName', 'department']}
      filters={filters}
      formFields={formFields}
      defaultValues={{ status: 'pending', paidAmount: 0 }}
    />
  )
}
