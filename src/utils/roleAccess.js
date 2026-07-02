import { ROLES } from './constants'

export const getFacultyCourseIds = (courses, facultyId, facultyName) =>
  courses
    .filter((c) => c.instructorId === facultyId || c.instructor === facultyName)
    .map((c) => c.id)

export const filterByFacultyCourses = (items, courseIdKey, courses, user) => {
  if (user?.role !== ROLES.FACULTY) return items
  const courseIds = getFacultyCourseIds(courses, user.facultyId, user.name)
  return items.filter((item) => courseIds.includes(item[courseIdKey]))
}

export const filterByStudent = (items, studentIdKey, user) => {
  if (user?.role !== ROLES.STUDENT) return items
  return items.filter((item) => item[studentIdKey] === user.studentId)
}

export const canManageData = (role) => role === ROLES.ADMIN || role === ROLES.FACULTY

export const isReadOnlyRole = (role, module) => {
  if (role === ROLES.STUDENT) return true
  if (role === ROLES.FACULTY && module === 'attendance') return false
  return false
}

export const canFacultyEditAttendance = (role) =>
  role === ROLES.ADMIN || role === ROLES.FACULTY
