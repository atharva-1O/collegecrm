import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiFileText, FiX } from 'react-icons/fi'
import { useData } from '../../context/DataContext'
import CrudModule, { Badge } from '../../components/common/CrudModule'
import Avatar from '../../components/common/Avatar'
import Card, { CardHeader } from '../../components/common/Card'
import { DEPARTMENTS, STATUS_OPTIONS } from '../../utils/constants'
import { formatDate } from '../../utils/helpers'

const columns = [
  {
    key: 'name',
    label: 'Faculty',
    render: (row) => (
      <div className="flex items-center gap-3">
        <Avatar name={row.name} size="sm" />
        <div>
          <p className="font-medium">{row.name}</p>
          <p className="text-xs text-text-secondary">{row.employeeId}</p>
        </div>
      </div>
    ),
  },
  { key: 'department', label: 'Department' },
  { key: 'designation', label: 'Designation' },
  { key: 'qualification', label: 'Qualification' },
  { key: 'experience', label: 'Experience', render: (row) => `${row.experience} yrs` },
  { key: 'status', label: 'Status', render: (row) => <Badge status={row.status} dot /> },
]

const filters = [
  { key: 'department', label: 'Department', options: DEPARTMENTS.map((d) => ({ value: d, label: d })) },
  { key: 'status', label: 'Status', options: STATUS_OPTIONS.filter((s) => ['active', 'inactive'].includes(s.value)).map((s) => ({ value: s.value, label: s.label })) },
]

const formFields = [
  { name: 'name', label: 'Full Name', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'phone', label: 'Phone' },
  { name: 'employeeId', label: 'Employee ID', required: true },
  { name: 'department', label: 'Department', type: 'select', required: true, options: DEPARTMENTS.map((d) => ({ value: d, label: d })) },
  { name: 'designation', label: 'Designation', type: 'select', required: true, options: [
    { value: 'Professor', label: 'Professor' },
    { value: 'Associate Professor', label: 'Associate Professor' },
    { value: 'Assistant Professor', label: 'Assistant Professor' },
    { value: 'Senior Lecturer', label: 'Senior Lecturer' },
    { value: 'Lecturer', label: 'Lecturer' },
  ] },
  { name: 'qualification', label: 'Qualification', type: 'select', options: [
    { value: 'Ph.D.', label: 'Ph.D.' },
    { value: 'M.Tech', label: 'M.Tech' },
    { value: 'M.Sc.', label: 'M.Sc.' },
    { value: 'MBA', label: 'MBA' },
    { value: 'M.Com', label: 'M.Com' },
  ] },
  { name: 'experience', label: 'Experience (years)', type: 'number' },
  { name: 'specialization', label: 'Specialization' },
  { name: 'status', label: 'Status', type: 'select', options: STATUS_OPTIONS.filter((s) => ['active', 'inactive'].includes(s.value)).map((s) => ({ value: s.value, label: s.label })) },
]

export default function FacultyPage() {
  const [selectedFaculty, setSelectedFaculty] = useState(null)

  return (
    <div className="space-y-6">
      <CrudModule
        title="Faculty Management"
        subtitle="Click a faculty member to view their assignments"
        collection="faculty"
        entityName="Faculty"
        columns={columns}
        searchFields={['name', 'email', 'employeeId', 'department']}
        filters={filters}
        formFields={formFields}
        defaultValues={{ status: 'active', experience: 5 }}
        sortBy="name"
        onRowClick={(faculty) => setSelectedFaculty(faculty)}
      />

      <AnimatePresence>
        {selectedFaculty && (
          <FacultyAssignmentsPanel
            faculty={selectedFaculty}
            onClose={() => setSelectedFaculty(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

function FacultyAssignmentsPanel({ faculty, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
    >
      <Card>
        <CardHeader
          title={`Assignments by ${faculty.name}`}
          subtitle={`${faculty.department} · ${faculty.designation}`}
          action={
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 text-text-secondary transition-colors"
            >
              <FiX size={18} />
            </button>
          }
        />
        <FacultyAssignmentsList facultyId={faculty.id} facultyName={faculty.name} />
      </Card>
    </motion.div>
  )
}

function FacultyAssignmentsList({ facultyId, facultyName }) {
  const { data } = useData()
  const assignments = data.assignments.filter(
    (a) => a.facultyId === facultyId || a.createdBy === facultyName
  )

  if (!assignments.length) {
    return <p className="text-sm text-text-secondary py-4">No assignments created by this faculty member.</p>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {assignments.map((a) => (
        <div key={a.id} className="p-4 rounded-xl bg-background border border-border hover:border-primary/30 transition-colors">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <FiFileText className="text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{a.title}</p>
              <p className="text-xs text-text-secondary mt-0.5">{a.courseName}</p>
              <p className="text-xs text-text-secondary">Due: {formatDate(a.dueDate)}</p>
              <div className="mt-2">
                <Badge status={a.status} dot />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
