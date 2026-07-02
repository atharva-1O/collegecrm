export const ROLES = {
  ADMIN: 'admin',
  FACULTY: 'faculty',
  STUDENT: 'student',
  PARENT: 'parent',
}

export const ROLE_LABELS = {
  admin: 'Administrator',
  faculty: 'Faculty',
  student: 'Student',
  parent: 'Parent',
}

export const MOCK_USERS = [
  {
    id: 'u1',
    email: 'admin@gmail.com',
    password: '123456',
    role: ROLES.ADMIN,
    name: 'Dr. Sarah Mitchell',
    avatar: null,
    department: 'Administration',
  },
  {
    id: 'u2',
    email: 'faculty@gmail.com',
    password: '123456',
    role: ROLES.FACULTY,
    name: 'Prof. James Anderson',
    avatar: null,
    department: 'Computer Science',
    facultyId: 'FAC001',
  },
  {
    id: 'u3',
    email: 'student@gmail.com',
    password: '123456',
    role: ROLES.STUDENT,
    name: 'Emily Rodriguez',
    avatar: null,
    department: 'Computer Science',
    studentId: 'STU001',
  },
  {
    id: 'u4',
    email: 'parent@gmail.com',
    password: '123456',
    role: ROLES.PARENT,
    name: 'Michael Rodriguez',
    avatar: null,
    childId: 'STU001',
  },
]

export const STORAGE_KEYS = {
  AUTH: 'educrm_auth',
  THEME: 'educrm_theme',
  SIDEBAR: 'educrm_sidebar_collapsed',
}

export const STATUS_OPTIONS = [
  { value: 'active', label: 'Active', color: 'success' },
  { value: 'inactive', label: 'Inactive', color: 'secondary' },
  { value: 'pending', label: 'Pending', color: 'warning' },
  { value: 'suspended', label: 'Suspended', color: 'danger' },
]

export const DEPARTMENTS = [
  'Computer Science',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Business Administration',
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English Literature',
]

export const ITEMS_PER_PAGE = 10
