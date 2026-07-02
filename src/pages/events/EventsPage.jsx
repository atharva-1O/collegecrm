import { useState } from 'react'
import { FiCalendar, FiBell } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'
import { ROLES } from '../../utils/constants'
import CrudModule, { Badge } from '../../components/common/CrudModule'
import PageHeader from '../../components/common/PageHeader'
import { cn, formatDate } from '../../utils/helpers'

const eventColumns = [
  { key: 'title', label: 'Event' },
  { key: 'type', label: 'Type', render: (row) => <Badge variant="primary">{row.type}</Badge> },
  { key: 'date', label: 'Date', render: (row) => formatDate(row.date) },
  { key: 'location', label: 'Location' },
  { key: 'attendees', label: 'Attendees', render: (row) => `${row.attendees}/${row.capacity}` },
  { key: 'status', label: 'Status', render: (row) => <Badge status={row.status} dot /> },
]

const noticeColumns = [
  { key: 'title', label: 'Notice' },
  { key: 'category', label: 'Category' },
  { key: 'priority', label: 'Priority', render: (row) => <Badge status={row.priority} /> },
  { key: 'author', label: 'Author' },
  { key: 'date', label: 'Date', render: (row) => formatDate(row.date) },
  { key: 'targetAudience', label: 'Audience', render: (row) => <Badge variant="secondary">{row.targetAudience}</Badge> },
]

const eventFormFields = [
  { name: 'title', label: 'Event Title', required: true },
  { name: 'description', label: 'Description', type: 'textarea' },
  { name: 'date', label: 'Start Date', type: 'date', required: true },
  { name: 'location', label: 'Location', required: true },
  { name: 'organizer', label: 'Organizer' },
  { name: 'type', label: 'Type', type: 'select', options: [
    { value: 'Academic', label: 'Academic' },
    { value: 'Cultural', label: 'Cultural' },
    { value: 'Sports', label: 'Sports' },
    { value: 'Workshop', label: 'Workshop' },
  ] },
  { name: 'capacity', label: 'Capacity', type: 'number' },
  { name: 'status', label: 'Status', type: 'select', options: [
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'ongoing', label: 'Ongoing' },
    { value: 'completed', label: 'Completed' },
  ] },
]

const noticeFormFields = [
  { name: 'title', label: 'Notice Title', required: true },
  { name: 'content', label: 'Content', type: 'textarea', required: true },
  { name: 'category', label: 'Category', type: 'select', options: [
    { value: 'Academic', label: 'Academic' },
    { value: 'Administrative', label: 'Administrative' },
    { value: 'General', label: 'General' },
  ] },
  { name: 'priority', label: 'Priority', type: 'select', options: [
    { value: 'high', label: 'High' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' },
  ] },
  { name: 'author', label: 'Author' },
  { name: 'targetAudience', label: 'Audience', type: 'select', options: [
    { value: 'all', label: 'All' },
    { value: 'students', label: 'Students' },
    { value: 'faculty', label: 'Faculty' },
  ] },
]

export default function EventsPage() {
  const [tab, setTab] = useState('events')
  const { user } = useAuth()
  const isReadOnly = user?.role !== ROLES.ADMIN

  const noticeFilter = (items) => {
    if (user?.role === ROLES.STUDENT) {
      return items.filter((n) => n.targetAudience === 'all' || n.targetAudience === 'students')
    }
    if (user?.role === ROLES.FACULTY) {
      return items.filter((n) => n.targetAudience === 'all' || n.targetAudience === 'faculty')
    }
    return items
  }

  return (
    <div>
      <PageHeader title="Events & Notices" subtitle="Campus events and announcements" />

      <div className="flex gap-2 mb-6">
        {[
          { id: 'events', label: 'Events', icon: FiCalendar },
          { id: 'notices', label: 'Notices', icon: FiBell },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all',
              tab === id ? 'bg-primary text-white shadow-sm' : 'bg-card border border-border text-text-secondary hover:border-primary hover:bg-blue-50 dark:hover:bg-blue-900/10'
            )}
          >
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>

      {tab === 'events' ? (
        <CrudModule
          title="Events"
          showHeader={false}
          collection="events"
          entityName="Event"
          columns={eventColumns}
          searchFields={['title', 'location', 'organizer']}
          formFields={eventFormFields}
          defaultValues={{ status: 'upcoming', attendees: 0, capacity: 100 }}
          sortBy="title"
          readOnly={isReadOnly}
          searchPlaceholder="Search events..."
        />
      ) : (
        <CrudModule
          title="Notices"
          showHeader={false}
          collection="notices"
          entityName="Notice"
          columns={noticeColumns}
          searchFields={['title', 'author', 'category']}
          formFields={noticeFormFields}
          defaultValues={{ priority: 'medium', targetAudience: 'all', status: 'active' }}
          sortBy="title"
          dataFilter={(items) => noticeFilter(items)}
          readOnly={isReadOnly}
          searchPlaceholder="Search notices..."
        />
      )}
    </div>
  )
}
