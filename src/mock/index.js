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
const faculty = generateFaculty(departments, 20)
const students = generateStudents(departments, 20)
const courses = generateCourses(departments, faculty, 15)
const exams = generateExams(courses)

export const mockData = {
  departments,
  faculty,
  students,
  courses,
  attendance: generateAttendance(students, courses),
  timetable: generateTimetable(courses),
  assignments: generateAssignments(courses, faculty),
  exams,
  results: generateResults(students, courses, exams),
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
