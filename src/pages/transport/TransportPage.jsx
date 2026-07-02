import CrudModule, { Badge } from '../../components/common/CrudModule'
import { formatCurrency } from '../../utils/helpers'

const columns = [
  { key: 'studentName', label: 'Student' },
  { key: 'route', label: 'Route' },
  { key: 'busNo', label: 'Bus No' },
  { key: 'pickupPoint', label: 'Pickup Point' },
  { key: 'pickupTime', label: 'Pickup' },
  { key: 'dropTime', label: 'Drop' },
  { key: 'fee', label: 'Fee', render: (row) => formatCurrency(row.fee) },
  { key: 'status', label: 'Status', render: (row) => <Badge status={row.status} dot /> },
]

const filters = [
  { key: 'status', label: 'Status', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
]

const formFields = [
  { name: 'studentName', label: 'Student Name', required: true },
  { name: 'route', label: 'Route', required: true },
  { name: 'busNo', label: 'Bus Number', required: true },
  { name: 'driver', label: 'Driver Name' },
  { name: 'pickupPoint', label: 'Pickup Point', required: true },
  { name: 'pickupTime', label: 'Pickup Time', required: true },
  { name: 'dropTime', label: 'Drop Time', required: true },
  { name: 'fee', label: 'Monthly Fee', type: 'number' },
  { name: 'status', label: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] },
]

export default function TransportPage() {
  return (
    <CrudModule
      title="Transport"
      subtitle="Manage transport routes and allocations"
      collection="transport"
      entityName="Transport Record"
      columns={columns}
      searchFields={['studentName', 'route', 'busNo', 'pickupPoint']}
      filters={filters}
      formFields={formFields}
      defaultValues={{ status: 'active' }}
    />
  )
}
