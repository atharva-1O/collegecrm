import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { FiCalendar, FiUser } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { ROLES, ASSIGNMENT_STATUSES } from '../../utils/constants'
import PageHeader from '../../components/common/PageHeader'
import Badge from '../../components/common/Badge'
import { formatDate, cn } from '../../utils/helpers'

const KANBAN_COLUMNS = [
  { id: 'pending', label: 'Pending', color: 'border-orange-300 dark:border-orange-700' },
  { id: 'in_progress', label: 'In Progress', color: 'border-blue-300 dark:border-blue-700' },
  { id: 'submitted', label: 'Submitted', color: 'border-green-300 dark:border-green-700' },
  { id: 'reviewed', label: 'Reviewed', color: 'border-emerald-400 dark:border-emerald-600' },
]

export default function AssignmentsPage() {
  const { user } = useAuth()
  const { data, updateItem } = useData()
  const isStudent = user?.role === ROLES.STUDENT
  const isFaculty = user?.role === ROLES.FACULTY

  const assignments = useMemo(() => {
    let items = data.assignments
    if (isStudent) {
      const student = data.students.find((s) => s.id === user?.studentId)
      if (student) {
        items = data.assignments.filter((a) => {
          const course = data.courses.find((c) => c.id === a.courseId)
          return course?.departmentId === student.departmentId
        })
      }
    } else if (isFaculty) {
      items = items.filter((a) => a.facultyId === user?.facultyId || a.createdBy === user?.name)
    }
    return items
  }, [data, user, isStudent, isFaculty])

  const moveAssignment = (id, newStatus) => {
    if (isStudent) return
    updateItem('assignments', id, { status: newStatus })
    toast.success('Assignment status updated')
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Assignments"
        subtitle={
          isStudent ? 'Track your course assignments' :
          isFaculty ? 'Manage assignments for your subjects' :
          'Kanban board for assignment workflow'
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {KANBAN_COLUMNS.map((col) => {
          const colItems = assignments.filter((a) => a.status === col.id)
          return (
            <div
              key={col.id}
              className={cn('bg-card rounded-2xl border-2 p-4 shadow-soft min-h-[400px]', col.color)}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-text-primary">{col.label}</h3>
                <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-background text-text-secondary">
                  {colItems.length}
                </span>
              </div>
              <div className="space-y-3">
                {colItems.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-4 rounded-xl bg-background border border-border hover:border-primary/30 hover:shadow-sm transition-all"
                  >
                    <p className="font-medium text-sm text-text-primary line-clamp-2">{item.title}</p>
                    <p className="text-xs text-text-secondary mt-1">{item.courseName}</p>
                    <div className="flex items-center gap-2 mt-2 text-xs text-text-secondary">
                      <FiCalendar size={12} />
                      <span>Due {formatDate(item.dueDate)}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1 text-xs text-text-secondary">
                      <FiUser size={12} />
                      <span>{item.createdBy}</span>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <Badge status={item.status} dot />
                      <span className="text-xs text-text-secondary">{item.totalMarks} marks</span>
                    </div>
                    {!isStudent && (
                      <div className="flex flex-wrap gap-1 mt-3 pt-3 border-t border-border">
                        {ASSIGNMENT_STATUSES.filter((s) => s.value !== item.status).map((s) => (
                          <button
                            key={s.value}
                            type="button"
                            onClick={() => moveAssignment(item.id, s.value)}
                            className="text-[10px] px-2 py-1 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-primary hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                          >
                            → {s.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
                {colItems.length === 0 && (
                  <p className="text-xs text-text-secondary text-center py-8">No assignments</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
