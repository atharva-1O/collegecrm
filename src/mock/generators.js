import { randomFrom, randomInt, randomDate } from '../utils/helpers'
import { DEPARTMENTS } from '../utils/constants'

const firstNames = [
  'James', 'Emily', 'Michael', 'Sarah', 'David', 'Jessica', 'Daniel', 'Ashley',
  'Christopher', 'Amanda', 'Matthew', 'Jennifer', 'Andrew', 'Elizabeth', 'Joshua',
  'Megan', 'Ryan', 'Nicole', 'Brandon', 'Stephanie', 'Kevin', 'Rachel', 'Justin',
  'Lauren', 'Tyler', 'Samantha', 'Jacob', 'Hannah', 'Nathan', 'Olivia', 'Ethan',
  'Sophia', 'Alexander', 'Emma', 'William', 'Isabella', 'Benjamin', 'Mia', 'Samuel',
  'Charlotte', 'Joseph', 'Abigail', 'Henry', 'Ella', 'Sebastian', 'Avery', 'Jack',
  'Scarlett', 'Owen', 'Grace', 'Lucas', 'Chloe', 'Mason', 'Victoria', 'Logan',
  'Lily', 'Aiden', 'Zoe', 'Carter', 'Natalie', 'Jayden', 'Aria', 'Dylan', 'Penelope',
  'Luke', 'Layla', 'Gabriel', 'Riley', 'Anthony', 'Nora', 'Isaac', 'Camila', 'Grayson',
  'Hazel', 'Julian', 'Violet', 'Levi', 'Aurora', 'Aaron', 'Savannah', 'Eli', 'Audrey',
  'Landon', 'Brooklyn', 'Jonathan', 'Bella', 'Nolan', 'Claire', 'Hunter', 'Skylar',
  'Caleb', 'Lucy', 'Christian', 'Paisley', 'Adrian', 'Everly', 'Miles', 'Anna',
]

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
  'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson',
  'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker',
  'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
  'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell',
  'Carter', 'Roberts', 'Turner', 'Phillips', 'Evans', 'Parker', 'Edwards', 'Collins',
  'Stewart', 'Morris', 'Murphy', 'Cook', 'Rogers', 'Morgan', 'Peterson', 'Cooper',
  'Reed', 'Bailey', 'Bell', 'Gomez', 'Kelly', 'Howard', 'Ward', 'Cox', 'Diaz',
  'Richardson', 'Wood', 'Watson', 'Brooks', 'Bennett', 'Gray', 'James', 'Reyes',
  'Cruz', 'Hughes', 'Price', 'Myers', 'Long', 'Foster', 'Sanders', 'Ross', 'Morales',
  'Powell', 'Sullivan', 'Russell', 'Ortiz', 'Jenkins', 'Gutierrez', 'Perry', 'Butler',
]

const courseTitles = [
  'Introduction to Programming', 'Data Structures', 'Algorithms', 'Database Systems',
  'Operating Systems', 'Computer Networks', 'Software Engineering', 'Web Development',
  'Machine Learning', 'Artificial Intelligence', 'Calculus I', 'Calculus II',
  'Linear Algebra', 'Discrete Mathematics', 'Physics I', 'Physics II', 'Chemistry I',
  'Organic Chemistry', 'Microeconomics', 'Macroeconomics', 'Financial Accounting',
  'Marketing Management', 'Business Ethics', 'Technical Writing', 'Public Speaking',
  'Digital Electronics', 'Circuit Analysis', 'Thermodynamics', 'Fluid Mechanics',
  'Structural Analysis', 'Environmental Science', 'Statistics', 'Probability Theory',
  'Research Methods', 'Project Management', 'Cloud Computing', 'Cybersecurity',
  'Mobile App Development', 'UI/UX Design', 'Data Analytics', 'Blockchain Fundamentals',
  'Quantum Computing', 'Bioinformatics', 'Game Development', 'Computer Graphics',
  'Embedded Systems', 'Signal Processing', 'Control Systems', 'Materials Science',
  'Technical Drawing',
]

const bookTitles = [
  'Clean Code', 'Design Patterns', 'Introduction to Algorithms', 'Database System Concepts',
  'Operating System Concepts', 'Computer Networking', 'The Pragmatic Programmer',
  'Structure and Interpretation of Computer Programs', 'Artificial Intelligence: A Modern Approach',
  'Deep Learning', 'Calculus: Early Transcendentals', 'Physics for Scientists and Engineers',
  'Campbell Biology', 'Principles of Economics', 'Financial Accounting', 'Marketing Management',
  'Engineering Mechanics', 'Digital Design', 'Thermodynamics: An Engineering Approach',
  'Structural Analysis', 'Research Design', 'Statistics for Business', 'Project Management Body of Knowledge',
]

const eventTitles = [
  'Annual Tech Fest', 'Career Fair 2026', 'Sports Day', 'Cultural Night', 'Hackathon',
  'Guest Lecture Series', 'Alumni Meet', 'Science Exhibition', 'Debate Competition',
  'Music Festival', 'Freshers Welcome', 'Graduation Ceremony', 'Industry Visit',
  'Workshop on AI', 'Blood Donation Camp', 'Environmental Awareness Week', 'Book Fair',
  'Photography Contest', 'Drama Festival', 'Entrepreneurship Summit',
]

const noticeTitles = [
  'Mid-Semester Exam Schedule Released', 'Library Hours Extended', 'Fee Payment Deadline',
  'Campus Wi-Fi Maintenance', 'New Course Registration Open', 'Holiday Notice',
  'Hostel Allocation Results', 'Transport Route Changes', 'Scholarship Applications Open',
  'Faculty Meeting Notice', 'Sports Team Trials', 'Internship Opportunities',
  'Research Grant Announcement', 'Campus Safety Guidelines', 'Graduation Application Deadline',
]

export const generateDepartments = () => {
  return DEPARTMENTS.map((name, i) => ({
    id: `DEPT${String(i + 1).padStart(3, '0')}`,
    name,
    code: name.split(' ').map((w) => w[0]).join('').slice(0, 4).toUpperCase(),
    head: `${randomFrom(firstNames)} ${randomFrom(lastNames)}`,
    facultyCount: randomInt(2, 5),
    studentCount: randomInt(80, 150),
    established: randomInt(1980, 2015),
    status: 'active',
    description: `${name} department offering undergraduate and graduate programs with industry-focused curriculum.`,
    email: `${name.toLowerCase().replace(/\s+/g, '.')}@university.edu`,
    phone: `+1 (555) ${randomInt(100, 999)}-${randomInt(1000, 9999)}`,
  }))
}

export const generateFaculty = (departments, count = 30) => {
  return Array.from({ length: count }, (_, i) => {
    const dept = randomFrom(departments)
    const firstName = randomFrom(firstNames)
    const lastName = randomFrom(lastNames)
    return {
      id: `FAC${String(i + 1).padStart(3, '0')}`,
      employeeId: `EMP${String(1000 + i)}`,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@university.edu`,
      phone: `+1 (555) ${randomInt(100, 999)}-${randomInt(1000, 9999)}`,
      department: dept.name,
      departmentId: dept.id,
      designation: randomFrom(['Professor', 'Associate Professor', 'Assistant Professor', 'Lecturer', 'Senior Lecturer']),
      qualification: randomFrom(['Ph.D.', 'M.Tech', 'M.Sc.', 'M.Phil.', 'MBA']),
      experience: randomInt(2, 25),
      specialization: randomFrom(['Software Engineering', 'AI/ML', 'Networks', 'Database', 'Embedded Systems', 'Data Science']),
      status: randomFrom(['active', 'active', 'active', 'inactive']),
      joinDate: randomDate(new Date(2010, 0, 1), new Date(2024, 0, 1)).toISOString(),
      salary: randomInt(60000, 120000),
      gender: randomFrom(['Male', 'Female']),
      address: `${randomInt(100, 9999)} ${randomFrom(['Oak', 'Maple', 'Pine', 'Cedar'])} St, Campus City`,
    }
  })
}

export const generateStudents = (departments, count = 100) => {
  return Array.from({ length: count }, (_, i) => {
    const dept = randomFrom(departments)
    const firstName = randomFrom(firstNames)
    const lastName = randomFrom(lastNames)
    const year = randomFrom([1, 2, 3, 4])
    return {
      id: `STU${String(i + 1).padStart(3, '0')}`,
      rollNo: `202${randomInt(0, 4)}${String(i + 1).padStart(4, '0')}`,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@student.edu`,
      phone: `+1 (555) ${randomInt(100, 999)}-${randomInt(1000, 9999)}`,
      department: dept.name,
      departmentId: dept.id,
      year,
      semester: randomInt(1, 8),
      status: randomFrom(['active', 'active', 'active', 'inactive', 'pending']),
      gender: randomFrom(['Male', 'Female']),
      dob: randomDate(new Date(2000, 0, 1), new Date(2006, 0, 1)).toISOString(),
      enrollmentDate: randomDate(new Date(2020, 0, 1), new Date(2025, 0, 1)).toISOString(),
      gpa: (randomInt(250, 400) / 100).toFixed(2),
      address: `${randomInt(100, 9999)} ${randomFrom(['Main', 'Park', 'Lake', 'River'])} Ave`,
      parentName: `${randomFrom(firstNames)} ${lastName}`,
      parentPhone: `+1 (555) ${randomInt(100, 999)}-${randomInt(1000, 9999)}`,
      bloodGroup: randomFrom(['A+', 'B+', 'O+', 'AB+', 'A-', 'B-', 'O-']),
    }
  })
}

export const generateCourses = (departments, faculty, count = 50) => {
  return Array.from({ length: count }, (_, i) => {
    const dept = randomFrom(departments)
    const instructor = randomFrom(faculty.filter((f) => f.department === dept.name) || faculty)
    return {
      id: `CRS${String(i + 1).padStart(3, '0')}`,
      code: `${dept.code}${randomInt(100, 499)}`,
      title: courseTitles[i % courseTitles.length],
      department: dept.name,
      departmentId: dept.id,
      instructor: instructor?.name || 'TBA',
      instructorId: instructor?.id,
      credits: randomFrom([2, 3, 4]),
      semester: randomInt(1, 8),
      year: randomFrom([1, 2, 3, 4]),
      enrolled: randomInt(20, 60),
      capacity: randomInt(40, 80),
      status: randomFrom(['active', 'active', 'scheduled', 'completed']),
      schedule: randomFrom(['Mon/Wed 10:00 AM', 'Tue/Thu 2:00 PM', 'Fri 9:00 AM', 'Mon/Wed/Fri 11:00 AM']),
      room: `Room ${randomInt(101, 450)}`,
      description: `Comprehensive course covering key concepts in ${courseTitles[i % courseTitles.length].toLowerCase()}.`,
    }
  })
}

export const generateAttendance = (students, courses) => {
  const records = []
  students.slice(0, 80).forEach((student) => {
    const course = randomFrom(courses)
    for (let d = 0; d < 5; d++) {
      records.push({
        id: `ATT${records.length + 1}`,
        studentId: student.id,
        studentName: student.name,
        courseId: course.id,
        courseName: course.title,
        date: randomDate(new Date(2026, 0, 1), new Date()).toISOString(),
        status: randomFrom(['present', 'present', 'present', 'absent', 'late']),
        markedBy: randomFrom(['Prof. Anderson', 'Dr. Mitchell', 'Prof. Chen']),
      })
    }
  })
  return records
}

export const generateTimetable = (courses, faculty) => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
  const slots = ['8:00 AM', '10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM']
  return courses.slice(0, 30).map((course, i) => ({
    id: `TT${String(i + 1).padStart(3, '0')}`,
    courseId: course.id,
    courseName: course.title,
    courseCode: course.code,
    faculty: course.instructor,
    facultyId: course.instructorId,
    day: days[i % days.length],
    timeSlot: slots[i % slots.length],
    duration: randomFrom(['1 hr', '1.5 hr', '2 hr']),
    room: course.room,
    department: course.department,
    type: randomFrom(['Lecture', 'Lab', 'Tutorial', 'Seminar']),
  }))
}

export const generateAssignments = (courses, students) => {
  const assignments = []
  courses.slice(0, 25).forEach((course, i) => {
    assignments.push({
      id: `ASG${String(i + 1).padStart(3, '0')}`,
      title: `${course.title} - Assignment ${randomInt(1, 5)}`,
      courseId: course.id,
      courseName: course.title,
      description: `Complete the assigned problems and submit before the deadline.`,
      dueDate: randomDate(new Date(), new Date(2026, 5, 30)).toISOString(),
      totalMarks: randomFrom([20, 25, 50, 100]),
      status: randomFrom(['active', 'active', 'completed', 'draft']),
      submissions: randomInt(15, course.enrolled),
      totalStudents: course.enrolled,
      createdBy: course.instructor,
    })
  })
  return assignments
}

export const generateExams = (courses) => {
  return courses.slice(0, 20).map((course, i) => ({
    id: `EXM${String(i + 1).padStart(3, '0')}`,
    title: `${course.title} - ${randomFrom(['Midterm', 'Final', 'Quiz', 'Practical'])}`,
    courseId: course.id,
    courseName: course.title,
    type: randomFrom(['Midterm', 'Final', 'Quiz', 'Practical']),
    date: randomDate(new Date(), new Date(2026, 5, 30)).toISOString(),
    duration: randomFrom(['1 hour', '2 hours', '3 hours']),
    totalMarks: randomFrom([50, 75, 100]),
    room: course.room,
    status: randomFrom(['scheduled', 'scheduled', 'completed', 'ongoing']),
    invigilator: course.instructor,
  }))
}

export const generateResults = (students, courses, exams) => {
  const results = []
  students.slice(0, 60).forEach((student, i) => {
    const exam = exams[i % exams.length]
    const course = courses.find((c) => c.id === exam.courseId) || randomFrom(courses)
    const marks = randomInt(35, 100)
    results.push({
      id: `RES${results.length + 1}`,
      studentId: student.id,
      studentName: student.name,
      courseId: course.id,
      courseName: course.title,
      examId: exam.id,
      examName: exam.title,
      marks,
      totalMarks: exam.totalMarks,
      grade: marks >= 90 ? 'A' : marks >= 80 ? 'B' : marks >= 70 ? 'C' : marks >= 60 ? 'D' : 'F',
      status: marks >= 40 ? 'pass' : 'fail',
      semester: student.semester,
    })
  })
  return results
}

export const generateFees = (students) => {
  return students.map((student, i) => {
    const total = randomInt(5000, 15000)
    const paid = randomFrom([0, total * 0.5, total * 0.75, total])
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
      paymentMethod: randomFrom(['Credit Card', 'Bank Transfer', 'Cash', 'Scholarship']),
    }
  })
}

export const generateLibrary = (students, faculty) => {
  return Array.from({ length: 40 }, (_, i) => {
    const borrower = randomFrom([...students.slice(0, 30), ...faculty.slice(0, 10)])
    return {
      id: `LIB${String(i + 1).padStart(3, '0')}`,
      bookTitle: bookTitles[i % bookTitles.length],
      isbn: `978-${randomInt(100000000, 999999999)}`,
      author: `${randomFrom(firstNames)} ${randomFrom(lastNames)}`,
      category: randomFrom(['Computer Science', 'Engineering', 'Business', 'Science', 'Literature']),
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
  const blocks = ['A', 'B', 'C', 'D']
  return students.slice(0, 50).map((student, i) => ({
    id: `HST${String(i + 1).padStart(3, '0')}`,
    studentId: student.id,
    studentName: student.name,
    block: randomFrom(blocks),
    roomNo: `${randomFrom(blocks)}-${randomInt(101, 450)}`,
    floor: randomInt(1, 5),
    bedNo: randomInt(1, 4),
    type: randomFrom(['Single', 'Double', 'Triple']),
    fee: randomInt(2000, 5000),
    status: randomFrom(['occupied', 'occupied', 'vacant', 'maintenance']),
    checkIn: randomDate(new Date(2025, 7, 1), new Date()).toISOString(),
    warden: `${randomFrom(firstNames)} ${randomFrom(lastNames)}`,
  }))
}

export const generateTransport = (students) => {
  const routes = ['Route 1 - Downtown', 'Route 2 - North Campus', 'Route 3 - East Side', 'Route 4 - West End', 'Route 5 - Central']
  return students.slice(0, 40).map((student, i) => ({
    id: `TRN${String(i + 1).padStart(3, '0')}`,
    studentId: student.id,
    studentName: student.name,
    route: randomFrom(routes),
    busNo: `BUS-${randomInt(101, 120)}`,
    driver: `${randomFrom(firstNames)} ${randomFrom(lastNames)}`,
    pickupPoint: randomFrom(['Main Gate', 'City Center', 'Railway Station', 'Bus Stand', 'Market Square']),
    pickupTime: randomFrom(['7:00 AM', '7:30 AM', '8:00 AM', '8:30 AM']),
    dropTime: randomFrom(['4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM']),
    fee: randomInt(500, 1500),
    status: randomFrom(['active', 'active', 'inactive']),
  }))
}

export const generateEvents = () => {
  return eventTitles.map((title, i) => ({
    id: `EVT${String(i + 1).padStart(3, '0')}`,
    title,
    description: `Join us for ${title.toLowerCase()} - an exciting event for all students and faculty.`,
    date: randomDate(new Date(), new Date(2026, 11, 31)).toISOString(),
    endDate: randomDate(new Date(2026, 0, 1), new Date(2026, 11, 31)).toISOString(),
    location: randomFrom(['Main Auditorium', 'Sports Complex', 'Conference Hall', 'Open Grounds', 'Lab Block']),
    organizer: randomFrom(['Student Council', 'Administration', 'CS Department', 'Sports Club']),
    type: randomFrom(['Academic', 'Cultural', 'Sports', 'Workshop', 'Seminar']),
    status: randomFrom(['upcoming', 'upcoming', 'ongoing', 'completed']),
    attendees: randomInt(50, 500),
    capacity: randomInt(100, 600),
  }))
}

export const generateNotices = () => {
  return noticeTitles.map((title, i) => ({
    id: `NTC${String(i + 1).padStart(3, '0')}`,
    title,
    content: `Important notice regarding ${title.toLowerCase()}. All concerned students and faculty are requested to take note and comply accordingly.`,
    date: randomDate(new Date(2025, 10, 1), new Date()).toISOString(),
    priority: randomFrom(['high', 'medium', 'low']),
    category: randomFrom(['Academic', 'Administrative', 'General', 'Emergency']),
    author: randomFrom(['Admin Office', 'Registrar', 'Dean', 'Student Affairs']),
    status: 'active',
    targetAudience: randomFrom(['all', 'students', 'faculty', 'parents']),
  }))
}

export const generateNotifications = () => {
  const types = ['info', 'success', 'warning', 'danger']
  const messages = [
    'New assignment posted in Data Structures',
    'Fee payment reminder for Semester 4',
    'Attendance marked for today\'s lecture',
    'Exam schedule updated for next week',
    'Library book due in 3 days',
    'New notice published by Admin',
    'Your assignment has been graded',
    'Hostel maintenance scheduled for Block B',
    'Transport route timing changed',
    'Event registration now open',
  ]
  return Array.from({ length: 25 }, (_, i) => ({
    id: `NOT${String(i + 1).padStart(3, '0')}`,
    title: messages[i % messages.length],
    message: `Details: ${messages[i % messages.length]}. Please check the portal for more information.`,
    type: randomFrom(types),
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
  return Array.from({ length: 20 }, (_, i) => ({
    id: `ACT${String(i + 1).padStart(3, '0')}`,
    action: randomFrom(actions),
    user: `${randomFrom(firstNames)} ${randomFrom(lastNames)}`,
    timestamp: randomDate(new Date(2026, 0, 1), new Date()).toISOString(),
    module: randomFrom(['Students', 'Fees', 'Attendance', 'Courses', 'Exams', 'Library']),
  }))
}
