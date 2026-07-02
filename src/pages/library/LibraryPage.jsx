import CrudModule, { Badge } from '../../components/common/CrudModule'

const columns = [
  { key: 'bookTitle', label: 'Book' },
  { key: 'author', label: 'Author' },
  { key: 'isbn', label: 'ISBN' },
  { key: 'borrowerName', label: 'Borrower' },
  { key: 'issueDate', label: 'Issued', render: (row) => new Date(row.issueDate).toLocaleDateString() },
  { key: 'dueDate', label: 'Due', render: (row) => new Date(row.dueDate).toLocaleDateString() },
  { key: 'status', label: 'Status', render: (row) => <Badge status={row.status} dot /> },
]

const filters = [
  { key: 'status', label: 'Status', options: [{ value: 'issued', label: 'Issued' }, { value: 'returned', label: 'Returned' }, { value: 'overdue', label: 'Overdue' }] },
  { key: 'category', label: 'Category', options: [{ value: 'Computer Science', label: 'CS' }, { value: 'Engineering', label: 'Engineering' }, { value: 'Business', label: 'Business' }] },
]

const formFields = [
  { name: 'bookTitle', label: 'Book Title', required: true },
  { name: 'author', label: 'Author', required: true },
  { name: 'isbn', label: 'ISBN', required: true },
  { name: 'category', label: 'Category', type: 'select', options: [{ value: 'Computer Science', label: 'Computer Science' }, { value: 'Engineering', label: 'Engineering' }, { value: 'Business', label: 'Business' }, { value: 'Science', label: 'Science' }] },
  { name: 'borrowerName', label: 'Borrower Name' },
  { name: 'issueDate', label: 'Issue Date', type: 'date' },
  { name: 'dueDate', label: 'Due Date', type: 'date' },
  { name: 'copies', label: 'Total Copies', type: 'number' },
  { name: 'available', label: 'Available', type: 'number' },
  { name: 'status', label: 'Status', type: 'select', options: [{ value: 'issued', label: 'Issued' }, { value: 'returned', label: 'Returned' }, { value: 'overdue', label: 'Overdue' }] },
]

export default function LibraryPage() {
  return (
    <CrudModule
      title="Library"
      subtitle="Manage library books and borrowing"
      collection="library"
      entityName="Book Record"
      columns={columns}
      searchFields={['bookTitle', 'author', 'isbn', 'borrowerName']}
      filters={filters}
      formFields={formFields}
      defaultValues={{ status: 'issued', copies: 1, available: 1 }}
    />
  )
}
