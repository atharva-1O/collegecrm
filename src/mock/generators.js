import { randomFrom, randomInt, randomDate } from '../utils/helpers'
import { DEPARTMENTS } from '../utils/constants'

const indianFirstNames = [
  'Aarav', 'Priya', 'Rahul', 'Ananya', 'Vikram', 'Kavya', 'Arjun', 'Sneha',
  'Rohan', 'Divya', 'Karan', 'Meera', 'Aditya', 'Isha', 'Nikhil', 'Pooja',
  'Sanjay', 'Neha', 'Varun', 'Shreya',
]

const indianLastNames = [
  'Sharma', 'Patel', 'Kumar', 'Singh', 'Reddy', 'Gupta', 'Iyer', 'Nair',
  'Desai', 'Joshi', 'Mehta', 'Rao', 'Verma', 'Malhotra', 'Chopra', 'Banerjee',
  'Pillai', 'Shetty', 'Kapoor', 'Khanna',
]

const facultyData = [
  { name: 'Prof. Rajesh Kumar', dept: 0, designation: 'Professor', qualification: 'Ph.D.', experience: 18, specialization: 'Artificial Intelligence' },
  { name: 'Dr. Meera Iyer', dept: 0, designation: 'Associate Professor', qualification: 'Ph.D.', experience: 12, specialization: 'Data Structures' },
  { name: 'Dr. Sanjay Reddy', dept: 0, designation: 'Assistant Professor', qualification: 'M.Tech', experience: 8, specialization: 'Web Development' },
  { name: 'Prof. Ananya Desai', dept: 0, designation: 'Professor', qualification: 'Ph.D.', experience: 20, specialization: 'Machine Learning' },
  { name: 'Dr. Vikram Nair', dept: 1, designation: 'Professor', qualification: 'Ph.D.', experience: 16, specialization: 'Digital Signal Processing' },
  { name: 'Dr. Kavya Rao', dept: 1, designation: 'Associate Professor', qualification: 'Ph.D.', experience: 10, specialization: 'VLSI Design' },
  { name: 'Dr. Arjun Pillai', dept: 1, designation: 'Assistant Professor', qualification: 'M.Tech', experience: 6, specialization: 'Embedded Systems' },
  { name: 'Prof. Divya Shetty', dept: 1, designation: 'Senior Lecturer', qualification: 'M.Tech', experience: 9, specialization: 'Communication Networks' },
  { name: 'Dr. Rohan Verma', dept: 2, designation: 'Professor', qualification: 'Ph.D.', experience: 22, specialization: 'Thermodynamics' },
  { name: 'Dr. Sneha Kapoor', dept: 2, designation: 'Associate Professor', qualification: 'Ph.D.', experience: 11, specialization: 'Fluid Mechanics' },
  { name: 'Dr. Karan Khanna', dept: 2, designation: 'Assistant Professor', qualification: 'M.Tech', experience: 7, specialization: 'Manufacturing' },
  { name: 'Prof. Aditya Banerjee', dept: 2, designation: 'Professor', qualification: 'Ph.D.', experience: 15, specialization: 'CAD/CAM' },
  { name: 'Dr. Isha Malhotra', dept: 3, designation: 'Associate Professor', qualification: 'Ph.D.', experience: 13, specialization: 'Structural Analysis' },
  { name: 'Dr. Nikhil Chopra', dept: 3, designation: 'Assistant Professor', qualification: 'M.Tech', experience: 5, specialization: 'Surveying' },
  { name: 'Prof. Pooja Gupta', dept: 3, designation: 'Professor', qualification: 'Ph.D.', experience: 19, specialization: 'Environmental Engineering' },
  { name: 'Dr. Varun Joshi', dept: 3, designation: 'Senior Lecturer', qualification: 'M.Tech', experience: 8, specialization: 'Geotechnical Engineering' },
  { name: 'Dr. Shreya Mehta', dept: 4, designation: 'Professor', qualification: 'Ph.D.', experience: 17, specialization: 'Financial Management' },
  { name: 'Dr. Aarav Patel', dept: 4, designation: 'Associate Professor', qualification: 'MBA', experience: 10, specialization: 'Marketing' },
  { name: 'Prof. Neha Singh', dept: 4, designation: 'Assistant Professor', qualification: 'MBA', experience: 6, specialization: 'Human Resources' },
  { name: 'Dr. Rahul Sharma', dept: 4, designation: 'Senior Lecturer', qualification: 'M.Com', experience: 9, specialization: 'Business Analytics' },
]

const studentData = [
  { first: 'Priya', last: 'Sharma', dept: 0, year: 3, semester: 5, gpa: '8.72' },
  { first: 'Rahul', last: 'Verma', dept: 0, year: 2, semester: 3, gpa: '7.85' },
  { first: 'Ananya', last: 'Reddy', dept: 0, year: 4, semester: 7, gpa: '9.01' },
  { first: 'Arjun', last: 'Nair', dept: 0, year: 1, semester: 1, gpa: '7.45' },
  { first: 'Kavya', last: 'Iyer', dept: 1, year: 3, semester: 5, gpa: '8.33' },
  { first: 'Vikram', last: 'Rao', dept: 1, year: 2, semester: 4, gpa: '7.92' },
  { first: 'Sneha', last: 'Pillai', dept: 1, year: 4, semester: 8, gpa: '8.67' },
  { first: 'Rohan', last: 'Shetty', dept: 1, year: 1, semester: 2, gpa: '7.58' },
  { first: 'Divya', last: 'Kapoor', dept: 2, year: 3, semester: 6, gpa: '8.15' },
  { first: 'Karan', last: 'Khanna', dept: 2, year: 2, semester: 3, gpa: '7.76' },
  { first: 'Aditya', last: 'Banerjee', dept: 2, year: 4, semester: 7, gpa: '8.44' },
  { first: 'Isha', last: 'Malhotra', dept: 2, year: 1, semester: 1, gpa: '7.33' },
  { first: 'Nikhil', last: 'Chopra', dept: 3, year: 3, semester: 5, gpa: '8.05' },
  { first: 'Pooja', last: 'Gupta', dept: 3, year: 2, semester: 4, gpa: '7.88' },
  { first: 'Varun', last: 'Joshi', dept: 3, year: 4, semester: 8, gpa: '8.91' },
  { first: 'Shreya', last: 'Mehta', dept: 3, year: 1, semester: 2, gpa: '7.62' },
  { first: 'Aarav', last: 'Patel', dept: 4, year: 2, semester: 3, gpa: '8.28' },
  { first: 'Neha', last: 'Singh', dept: 4, year: 1, semester: 1, gpa: '7.95' },
  { first: 'Sanjay', last: 'Desai', dept: 4, year: 3, semester: 5, gpa: '8.52' },
  { first: 'Meera', last: 'Joshi', dept: 4, year: 4, semester: 7, gpa: '9.12' },
]

const courseData = [
  { title: 'Data Structures & Algorithms', dept: 0, facultyIdx: 1, credits: 4, semester: 3 },
  { title: 'Database Management Systems', dept: 0, facultyIdx: 0, credits: 3, semester: 4 },
  { title: 'Machine Learning', dept: 0, facultyIdx: 3, credits: 4, semester: 6 },
  { title: 'Web Technologies', dept: 0, facultyIdx: 2, credits: 3, semester: 5 },
  { title: 'Digital Signal Processing', dept: 1, facultyIdx: 4, credits: 4, semester: 5 },
  { title: 'VLSI Design', dept: 1, facultyIdx: 5, credits: 3, semester: 6 },
  { title: 'Embedded Systems', dept: 1, facultyIdx: 6, credits: 4, semester: 7 },
  { title: 'Thermodynamics', dept: 2, facultyIdx: 8, credits: 4, semester: 3 },
  { title: 'Fluid Mechanics', dept: 2, facultyIdx: 9, credits: 3, semester: 4 },
  { title: 'Manufacturing Processes', dept: 2, facultyIdx: 10, credits: 3, semester: 5 },
  { title: 'Structural Analysis', dept: 3, facultyIdx: 12, credits: 4, semester: 5 },
  { title: 'Surveying & Geomatics', dept: 3, facultyIdx: 13, credits: 3, semester: 3 },
  { title: 'Environmental Engineering', dept: 3, facultyIdx: 14, credits: 3, semester: 6 },
  { title: 'Financial Management', dept: 4, facultyIdx: 16, credits: 3, semester: 3 },
  { title: 'Business Analytics', dept: 4, facultyIdx: 19, credits: 4, semester: 5 },
]

const eventTitles = [
  'TechFest 2026', 'Annual Career Fair', 'Inter-College Sports Meet', 'Cultural Night Rangoli',
  'Smart India Hackathon', 'Guest Lecture on AI Ethics', 'Alumni Homecoming', 'Science Model Exhibition',
  'National Debate Championship', 'Classical Music Fest', 'Freshers Induction', 'Convocation Ceremony',
  'Industry Visit – TCS Pune', 'Workshop on Cloud Computing', 'Blood Donation Drive',
  'Green Campus Week', 'National Book Fair', 'Photography Contest', 'Drama Festival Natya',
  'Startup Summit India',
]

const noticeTitles = [
  'Mid-Semester Exam Schedule – March 2026', 'Central Library Extended Hours', 'Semester Fee Payment Deadline',
  'Campus Network Maintenance – Sunday', 'Odd Semester Course Registration', 'Holi Holiday Notice',
  'Hostel Room Allotment Results', 'Bus Route Timing Update', 'Merit Scholarship Applications Open',
  'Faculty Development Programme', 'Cricket Team Selection Trials', 'Summer Internship Drives',
  'UGC Research Grant Announcement', 'Campus Safety & Security Guidelines', 'Graduation Form Submission Deadline',
]

export const generateDepartments = () => {
  return DEPARTMENTS.map((name, i) => ({
    id: `DEPT${String(i + 1).padStart(3, '0')}`,
    name,
    code: ['CSE', 'ECE', 'ME', 'CE', 'MBA'][i],
    head: facultyData.find((f) => f.dept === i)?.name || `${randomFrom(indianFirstNames)} ${randomFrom(indianLastNames)}`,
    facultyCount: facultyData.filter((f) => f.dept === i).length,
    studentCount: studentData.filter((s) => s.dept === i).length,
    established: [1998, 2001, 1995, 2003, 2010][i],
    status: 'active',
    description: `${name} department at EduCRM Institute of Technology, Pune.`,
    email: `${['cse', 'ece', 'me', 'ce', 'mba'][i]}@educrm.edu.in`,
    phone: `+91 20 ${randomInt(2500, 2899)} ${randomInt(1000, 9999)}`,
  }))
}

export const generateFaculty = (departments, count = 20) => {
  return facultyData.slice(0, count).map((f, i) => {
    const dept = departments[f.dept]
    const [title, ...rest] = f.name.split(' ')
    const fullName = rest.length ? rest.join(' ') : f.name
    const displayName = f.name
    return {
      id: `FAC${1000 + i}`,
      employeeId: `FAC${1000 + i}`,
      name: displayName,
      email: `${displayName.split(' ').pop().toLowerCase()}.${dept.code.toLowerCase()}@educrm.edu.in`,
      phone: `+91 ${randomInt(70, 99)}${randomInt(10000000, 99999999)}`,
      department: dept.name,
      departmentId: dept.id,
      designation: f.designation,
      qualification: f.qualification,
      experience: f.experience,
      specialization: f.specialization,
      status: i === 19 ? 'inactive' : 'active',
      joinDate: randomDate(new Date(2010, 0, 1), new Date(2022, 0, 1)).toISOString(),
      salary: randomInt(800000, 1800000),
      gender: i % 2 === 0 ? 'Male' : 'Female',
      address: `${randomInt(1, 150)}, FC Road, Pune, Maharashtra`,
    }
  })
}

export const generateStudents = (departments, count = 20) => {
  return studentData.slice(0, count).map((s, i) => {
    const dept = departments[s.dept]
    const name = `${s.first} ${s.last}`
    return {
      id: `STU${1000 + i}`,
      rollNo: `202${6 - s.year}${String(i + 1).padStart(3, '0')}`,
      name,
      email: `${s.first.toLowerCase()}.${s.last.toLowerCase()}@educrm.edu.in`,
      phone: `+91 ${randomInt(70, 99)}${randomInt(10000000, 99999999)}`,
      department: dept.name,
      departmentId: dept.id,
      year: s.year,
      semester: s.semester,
      status: i === 18 ? 'inactive' : i === 19 ? 'pending' : 'active',
      gender: s.first.endsWith('a') || s.first.endsWith('i') ? 'Female' : 'Male',
      dob: randomDate(new Date(2002, 0, 1), new Date(2006, 0, 1)).toISOString(),
      enrollmentDate: randomDate(new Date(2022, 0, 1), new Date(2025, 0, 1)).toISOString(),
      gpa: s.gpa,
      address: `${randomInt(1, 200)}, MG Road, Pune, Maharashtra`,
      parentName: `${randomFrom(indianFirstNames)} ${s.last}`,
      parentPhone: `+91 ${randomInt(70, 99)}${randomInt(10000000, 99999999)}`,
      bloodGroup: randomFrom(['A+', 'B+', 'O+', 'AB+', 'A-', 'B-', 'O-']),
    }
  })
}

export const generateCourses = (departments, faculty, count = 15) => {
  return courseData.slice(0, count).map((c, i) => {
    const dept = departments[c.dept]
    const instructor = faculty[c.facultyIdx]
    return {
      id: `CRS${String(i + 1).padStart(3, '0')}`,
      code: `${dept.code}${101 + i}`,
      title: c.title,
      department: dept.name,
      departmentId: dept.id,
      instructor: instructor?.name || 'TBA',
      instructorId: instructor?.id,
      credits: c.credits,
      semester: c.semester,
      year: Math.ceil(c.semester / 2),
      enrolled: randomInt(25, 45),
      capacity: 60,
      status: 'active',
      schedule: randomFrom(['Mon/Wed 10:00 AM', 'Tue/Thu 2:00 PM', 'Fri 9:00 AM', 'Mon/Wed/Fri 11:00 AM']),
      room: `Block ${dept.code}-${randomInt(101, 320)}`,
      description: `Comprehensive course covering key concepts in ${c.title.toLowerCase()}.`,
    }
  })
}

export const generateAttendance = (students, courses) => {
  const records = []
  const statuses = ['present', 'present', 'present', 'absent', 'late']
  students.forEach((student) => {
    const deptCourses = courses.filter((c) => c.departmentId === student.departmentId).slice(0, 2)
    deptCourses.forEach((course) => {
      for (let d = 0; d < 4; d++) {
        const faculty = course.instructor
        records.push({
          id: `ATT${records.length + 1}`,
          studentId: student.id,
          studentName: student.name,
          courseId: course.id,
          courseName: course.title,
          department: student.department,
          date: randomDate(new Date(2026, 0, 1), new Date()).toISOString(),
          status: randomFrom(statuses),
          markedBy: faculty,
        })
      }
    })
  })
  return records
}

export const generateTimetable = (courses) => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
  const slots = ['9:00 AM', '11:00 AM', '1:00 PM', '3:00 PM']
  const topics = [
    'Introduction & Overview', 'Core Concepts', 'Practical Lab Session', 'Case Study Discussion',
    'Mid-term Review', 'Advanced Topics', 'Project Presentation', 'Revision & Q&A',
  ]
  return courses.map((course, i) => ({
    id: `TT${String(i + 1).padStart(3, '0')}`,
    courseId: course.id,
    courseName: course.title,
    subject: course.title,
    faculty: course.instructor,
    facultyId: course.instructorId,
    classroom: course.room,
    topic: topics[i % topics.length],
    deadline: randomDate(new Date(), new Date(2026, 5, 30)).toISOString(),
    day: days[i % days.length],
    timeSlot: slots[i % slots.length],
    duration: randomFrom(['1 hr', '1.5 hr', '2 hr']),
    room: course.room,
    department: course.department,
    type: randomFrom(['Lecture', 'Lab', 'Tutorial']),
  }))
}

export const generateAssignments = (courses, faculty) => {
  const kanbanStatuses = ['pending', 'in_progress', 'submitted', 'reviewed']
  const assignments = []
  courses.forEach((course, i) => {
    kanbanStatuses.forEach((status, j) => {
      if (i >= 12 && j > 1) return
      assignments.push({
        id: `ASG${String(assignments.length + 1).padStart(3, '0')}`,
        title: `${course.title} – Assignment ${j + 1}`,
        courseId: course.id,
        courseName: course.title,
        subject: course.title,
        description: `Complete the assigned problems for ${course.title} and submit before the deadline.`,
        dueDate: randomDate(new Date(), new Date(2026, 5, 30)).toISOString(),
        totalMarks: randomFrom([20, 25, 50, 100]),
        status,
        submissions: randomInt(10, course.enrolled),
        totalStudents: course.enrolled,
        createdBy: course.instructor,
        facultyId: course.instructorId,
      })
    })
  })
  return assignments
}

export const generateExams = (courses) => {
  return courses.slice(0, 12).map((course, i) => ({
    id: `EXM${String(i + 1).padStart(3, '0')}`,
    title: `${course.title} – ${randomFrom(['Midterm', 'Final', 'Quiz'])}`,
    courseId: course.id,
    courseName: course.title,
    type: randomFrom(['Midterm', 'Final', 'Quiz']),
    date: randomDate(new Date(), new Date(2026, 5, 30)).toISOString(),
    duration: randomFrom(['1 hour', '2 hours', '3 hours']),
    totalMarks: randomFrom([50, 75, 100]),
    room: course.room,
    status: randomFrom(['scheduled', 'scheduled', 'completed']),
    invigilator: course.instructor,
    facultyId: course.instructorId,
  }))
}

export const generateResults = (students, courses, exams) => {
  const results = []
  students.forEach((student) => {
    const deptExams = exams.filter((e) => {
      const course = courses.find((c) => c.id === e.courseId)
      return course?.departmentId === student.departmentId
    }).slice(0, 3)
    deptExams.forEach((exam) => {
      const marks = randomInt(35, 98)
      results.push({
        id: `RES${results.length + 1}`,
        studentId: student.id,
        studentName: student.name,
        courseId: exam.courseId,
        courseName: exam.courseName,
        examId: exam.id,
        examName: exam.title,
        marks,
        totalMarks: exam.totalMarks,
        grade: marks >= 90 ? 'A' : marks >= 80 ? 'B' : marks >= 70 ? 'C' : marks >= 60 ? 'D' : 'F',
        status: marks >= 40 ? 'pass' : 'fail',
        semester: student.semester,
      })
    })
  })
  return results
}

export const generateFees = (students) => {
  return students.map((student, i) => {
    const total = randomInt(85000, 175000)
    const paidOptions = [0, total * 0.5, total * 0.75, total]
    const paid = paidOptions[i % paidOptions.length]
    return {
      id: `FEE${String(i + 1).padStart(3, '0')}`,
      studentId: student.id,
      studentName: student.name,
      department: student.department,
      semester: student.semester,
      totalAmount: total,
      paidAmount: Math.round(paid),
      dueAmount: Math.round(total - paid),
      dueDate: randomDate(new Date(), new Date(2026, 5, 30)).toISOString(),
      status: paid >= total ? 'paid' : paid > 0 ? 'partial' : randomFrom(['pending', 'overdue']),
      lastPaymentDate: paid > 0 ? randomDate(new Date(2025, 6, 1), new Date()).toISOString() : null,
      paymentMethod: randomFrom(['UPI', 'Net Banking', 'Debit Card', 'Scholarship']),
    }
  })
}

export const generateLibrary = (students, faculty) => {
  const bookTitles = [
    'Clean Code', 'Introduction to Algorithms', 'Database System Concepts',
    'Operating System Concepts', 'Deep Learning', 'Campbell Biology',
    'Principles of Economics', 'Engineering Mechanics', 'Digital Design',
  ]
  return Array.from({ length: 20 }, (_, i) => {
    const borrower = randomFrom([...students, ...faculty.slice(0, 5)])
    return {
      id: `LIB${String(i + 1).padStart(3, '0')}`,
      bookTitle: bookTitles[i % bookTitles.length],
      isbn: `978-${randomInt(100000000, 999999999)}`,
      author: `${randomFrom(indianFirstNames)} ${randomFrom(indianLastNames)}`,
      category: randomFrom(['Computer Science', 'Engineering', 'Business', 'Science']),
      borrowerId: borrower.id,
      borrowerName: borrower.name,
      borrowerType: borrower.id.startsWith('STU') ? 'student' : 'faculty',
      issueDate: randomDate(new Date(2025, 9, 1), new Date()).toISOString(),
      dueDate: randomDate(new Date(), new Date(2026, 3, 30)).toISOString(),
      returnDate: randomFrom([null, null, randomDate(new Date(2025, 9, 1), new Date()).toISOString()]),
      status: randomFrom(['issued', 'issued', 'returned', 'overdue']),
      copies: randomInt(1, 5),
      available: randomInt(0, 3),
    }
  })
}

export const generateHostel = (students) => {
  const blocks = ['A', 'B', 'C']
  return students.slice(0, 15).map((student, i) => ({
    id: `HST${String(i + 1).padStart(3, '0')}`,
    studentId: student.id,
    studentName: student.name,
    block: randomFrom(blocks),
    roomNo: `${randomFrom(blocks)}-${randomInt(101, 350)}`,
    floor: randomInt(1, 4),
    bedNo: randomInt(1, 4),
    type: randomFrom(['Single', 'Double', 'Triple']),
    fee: randomInt(45000, 85000),
    status: randomFrom(['occupied', 'occupied', 'vacant']),
    checkIn: randomDate(new Date(2025, 7, 1), new Date()).toISOString(),
    warden: `Dr. ${randomFrom(indianFirstNames)} ${randomFrom(indianLastNames)}`,
  }))
}

export const generateTransport = (students) => {
  const routes = ['Route 1 – Shivajinagar', 'Route 2 – Hinjewadi', 'Route 3 – Kothrud', 'Route 4 – Hadapsar']
  return students.slice(0, 12).map((student, i) => ({
    id: `TRN${String(i + 1).padStart(3, '0')}`,
    studentId: student.id,
    studentName: student.name,
    route: randomFrom(routes),
    busNo: `MH-12-${randomInt(1001, 1050)}`,
    driver: `${randomFrom(indianFirstNames)} ${randomFrom(indianLastNames)}`,
    pickupPoint: randomFrom(['Main Gate', 'Swargate', 'Pune Station', 'Deccan']),
    pickupTime: randomFrom(['7:00 AM', '7:30 AM', '8:00 AM']),
    dropTime: randomFrom(['4:30 PM', '5:00 PM', '5:30 PM']),
    fee: randomInt(12000, 24000),
    status: randomFrom(['active', 'active', 'inactive']),
  }))
}

export const generateEvents = () => {
  return eventTitles.map((title, i) => ({
    id: `EVT${String(i + 1).padStart(3, '0')}`,
    title,
    description: `Join us for ${title} at EduCRM Institute of Technology, Pune.`,
    date: randomDate(new Date(), new Date(2026, 11, 31)).toISOString(),
    endDate: randomDate(new Date(2026, 0, 1), new Date(2026, 11, 31)).toISOString(),
    location: randomFrom(['Main Auditorium', 'Sports Complex', 'Seminar Hall', 'Open Grounds', 'Lab Block']),
    organizer: randomFrom(['Student Council', 'Administration', 'CSE Department', 'Sports Club']),
    type: randomFrom(['Academic', 'Cultural', 'Sports', 'Workshop', 'Seminar']),
    status: randomFrom(['upcoming', 'upcoming', 'ongoing', 'completed']),
    attendees: randomInt(50, 400),
    capacity: randomInt(100, 500),
  }))
}

export const generateNotices = () => {
  return noticeTitles.map((title, i) => ({
    id: `NTC${String(i + 1).padStart(3, '0')}`,
    title,
    content: `Important notice regarding ${title.toLowerCase()}. All concerned students and faculty are requested to take note.`,
    date: randomDate(new Date(2025, 10, 1), new Date()).toISOString(),
    priority: randomFrom(['high', 'medium', 'low']),
    category: randomFrom(['Academic', 'Administrative', 'General', 'Emergency']),
    author: randomFrom(['Admin Office', 'Registrar', 'Dean', 'Student Affairs']),
    status: 'active',
    targetAudience: randomFrom(['all', 'students', 'faculty']),
  }))
}

export const generateNotifications = () => {
  const messages = [
    'New assignment posted in Data Structures',
    'Fee payment reminder for Semester 5',
    'Attendance marked for today\'s lecture',
    'Exam schedule updated for next week',
    'Library book due in 3 days',
    'New notice published by Admin',
    'Your assignment has been graded',
    'Event registration now open for TechFest',
  ]
  return Array.from({ length: 20 }, (_, i) => ({
    id: `NOT${String(i + 1).padStart(3, '0')}`,
    title: messages[i % messages.length],
    message: `Details: ${messages[i % messages.length]}. Please check the portal for more information.`,
    type: randomFrom(['info', 'success', 'warning', 'danger']),
    read: randomFrom([true, false, false]),
    date: randomDate(new Date(2026, 0, 1), new Date()).toISOString(),
  }))
}

export const generateActivities = () => {
  const actions = [
    'New student enrolled', 'Fee payment received', 'Assignment submitted',
    'Attendance marked', 'Course created', 'Exam scheduled', 'Notice published',
    'Faculty assigned', 'Result published', 'Library book issued',
  ]
  return Array.from({ length: 15 }, (_, i) => ({
    id: `ACT${String(i + 1).padStart(3, '0')}`,
    action: randomFrom(actions),
    user: `${randomFrom(indianFirstNames)} ${randomFrom(indianLastNames)}`,
    timestamp: randomDate(new Date(2026, 0, 1), new Date()).toISOString(),
    module: randomFrom(['Students', 'Fees', 'Attendance', 'Courses', 'Exams', 'Library']),
  }))
}
