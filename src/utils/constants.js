export const ROLES = {
  ADMIN: 'admin',
  FACULTY: 'faculty',
  STUDENT: 'student',
}

export const ROLE_LABELS = {
  admin: 'Administrator',
  faculty: 'Faculty',
  student: 'Student',
}

export const MOCK_USERS = [
  {
    id: 'ADM1000',
    email: 'admin@gmail.com',
    password: '123456',
    role: ROLES.ADMIN,
    name: 'Dr. Ananya Desai',
    avatar: null,
    department: 'Administration',
  },
  {
    id: 'FAC1000',
    email: 'faculty@gmail.com',
    password: '123456',
    role: ROLES.FACULTY,
    name: 'Prof. Rajesh Kumar',
    avatar: null,
    department: 'Computer Science & Engineering',
    facultyId: 'FAC1000',
  },
  {
    id: 'STU1000',
    email: 'student@gmail.com',
    password: '123456',
    role: ROLES.STUDENT,
    name: 'Priya Sharma',
    avatar: null,
    department: 'Computer Science & Engineering',
    studentId: 'STU1000',
  },
]

export const STORAGE_KEYS = {
  AUTH: 'educrm_auth',
  THEME: 'educrm_theme',
  SIDEBAR: 'educrm_sidebar_collapsed',
  SETTINGS: 'educrm_settings',
}

export const STATUS_OPTIONS = [
  { value: 'active', label: 'Active', color: 'primary' },
  { value: 'completed', label: 'Completed', color: 'success' },
  { value: 'pending', label: 'Pending', color: 'warning' },
  { value: 'inactive', label: 'Inactive', color: 'secondary' },
  { value: 'cancelled', label: 'Cancelled', color: 'danger' },
]

export const DEPARTMENTS = [
  'Computer Science & Engineering',
  'Electronics & Communication',
  'Mechanical Engineering',
  'Civil Engineering',
  'Master of Business Administration',
]

export const ASSIGNMENT_STATUSES = [
  { value: 'pending', label: 'Pending', color: 'warning' },
  { value: 'in_progress', label: 'In Progress', color: 'primary' },
  { value: 'submitted', label: 'Submitted', color: 'success' },
  { value: 'reviewed', label: 'Reviewed', color: 'success' },
]

export const ITEMS_PER_PAGE = 10
