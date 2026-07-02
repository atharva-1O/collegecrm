// import CrudModule, { Badge } from '../../components/common/CrudModule'
// import { formatCurrency } from '../../utils/helpers'

// const columns = [
//   { key: 'studentName', label: 'Student' },
//   { key: 'block', label: 'Block' },
//   { key: 'roomNo', label: 'Room' },
//   { key: 'floor', label: 'Floor' },
//   { key: 'type', label: 'Type' },
//   { key: 'fee', label: 'Fee', render: (row) => formatCurrency(row.fee) },
//   { key: 'status', label: 'Status', render: (row) => <Badge status={row.status} dot /> },
// ]

// const filters = [
//   { key: 'block', label: 'Block', options: ['A', 'B', 'C', 'D'].map((b) => ({ value: b, label: `Block ${b}` })) },
//   { key: 'status', label: 'Status', options: [{ value: 'occupied', label: 'Occupied' }, { value: 'vacant', label: 'Vacant' }, { value: 'maintenance', label: 'Maintenance' }] },
// ]

// const formFields = [
//   { name: 'studentName', label: 'Student Name', required: true },
//   { name: 'block', label: 'Block', type: 'select', required: true, options: ['A', 'B', 'C', 'D'].map((b) => ({ value: b, label: `Block ${b}` })) },
//   { name: 'roomNo', label: 'Room No', required: true },
//   { name: 'floor', label: 'Floor', type: 'number' },
//   { name: 'bedNo', label: 'Bed No', type: 'number' },
//   { name: 'type', label: 'Room Type', type: 'select', options: [{ value: 'Single', label: 'Single' }, { value: 'Double', label: 'Double' }, { value: 'Triple', label: 'Triple' }] },
//   { name: 'fee', label: 'Monthly Fee', type: 'number' },
//   { name: 'warden', label: 'Warden' },
//   { name: 'status', label: 'Status', type: 'select', options: [{ value: 'occupied', label: 'Occupied' }, { value: 'vacant', label: 'Vacant' }, { value: 'maintenance', label: 'Maintenance' }] },
// ]

// export default function HostelPage() {
//   return (
//     <CrudModule
//       title="Hostel Management"
//       subtitle="Manage hostel rooms and allocations"
//       collection="hostel"
//       entityName="Hostel Record"
//       columns={columns}
//       searchFields={['studentName', 'roomNo', 'block']}
//       filters={filters}
//       formFields={formFields}
//       defaultValues={{ status: 'occupied', type: 'Double' }}
//     />
//   )
// }
