import {
  generateDepartments,
  generateFaculty,
  generateStudents,
  generateCourses,
  generateAttendance,
  generateTimetable,
  generateAssignments,
  generateExams,
  generateResults,
  generateFees,
  generateLibrary,
  generateHostel,
  generateTransport,
  generateEvents,
  generateNotices,
  generateNotifications,
  generateActivities,
} from './generators'

const departments = generateDepartments()
const faculty = generateFaculty(departments, 30)
const students = generateStudents(departments, 100)
const courses = generateCourses(departments, faculty, 50)

export const mockData = {
  departments,
  faculty,
  students,
  courses,
  attendance: generateAttendance(students, courses),
  timetable: generateTimetable(courses, faculty),
  assignments: generateAssignments(courses, students),
  exams: generateExams(courses),
  results: generateResults(students, courses, generateExams(courses)),
  fees: generateFees(students),
  library: generateLibrary(students, faculty),
  hostel: generateHostel(students),
  transport: generateTransport(students),
  events: generateEvents(),
  notices: generateNotices(),
  notifications: generateNotifications(),
  activities: generateActivities(),
}

export default mockData
