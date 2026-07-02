import CrudModule, { Badge } from '../../components/common/CrudModule'
import { DEPARTMENTS } from '../../utils/constants'

const columns = [
  { key: 'courseCode', label: 'Code' },
  { key: 'courseName', label: 'Course' },
  { key: 'faculty', label: 'Faculty' },
  { key: 'day', label: 'Day' },
  { key: 'timeSlot', label: 'Time' },
  { key: 'room', label: 'Room' },
  { key: 'type', label: 'Type', render: (row) => <Badge variant="primary">{row.type}</Badge> },
]

const filters = [
  { key: 'day', label: 'Day', options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((d) => ({ value: d, label: d })) },
  { key: 'department', label: 'Department', options: DEPARTMENTS.map((d) => ({ value: d, label: d })) },
]

const formFields = [
  { name: 'courseCode', label: 'Course Code', required: true },
  { name: 'courseName', label: 'Course Name', required: true },
  { name: 'faculty', label: 'Faculty', required: true },
  { name: 'day', label: 'Day', type: 'select', required: true, options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((d) => ({ value: d, label: d })) },
  { name: 'timeSlot', label: 'Time Slot', required: true },
  { name: 'duration', label: 'Duration' },
  { name: 'room', label: 'Room', required: true },
  { name: 'department', label: 'Department', type: 'select', options: DEPARTMENTS.map((d) => ({ value: d, label: d })) },
  { name: 'type', label: 'Type', type: 'select', options: [{ value: 'Lecture', label: 'Lecture' }, { value: 'Lab', label: 'Lab' }, { value: 'Tutorial', label: 'Tutorial' }] },
]

export default function TimetablePage() {
  return (
    <CrudModule
      title="Timetable"
      subtitle="Manage class schedules and timetables"
      collection="timetable"
      entityName="Schedule"
      columns={columns}
      searchFields={['courseName', 'faculty', 'room', 'day']}
      filters={filters}
      formFields={formFields}
      defaultValues={{ type: 'Lecture', duration: '1 hr' }}
    />
  )
}
