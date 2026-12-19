export type Role = 'student' | 'faculty' | 'admin'
export type AttendanceStatus = 'present' | 'absent' | 'leave'
export type AssignmentStatus = 'pending' | 'submitted' | 'graded'
export type BranchCode = 'CSE' | 'AIDS' | 'CIVIL' | 'MECH' | 'EE' | 'ECE'

export interface Department {
  id: string
  code: BranchCode
  name: string
  shortName: string
  color: string
}

export interface Semester {
  id: string
  label: string // "Sem 1"
  number: number // 1..8
}

export interface Subject {
  id: string
  code: string // "5CS4-01"
  name: string
  shortName: string
  branch: BranchCode
  semester: number
  credits: number
  facultyId: string
  color: string
  totalClasses: number
}

export interface Unit {
  id: string
  subjectId: string
  unitNumber: number // 1..5
  title: string
  topics: string[]
  weightage: string // "20%"
}

export interface Note {
  id: string
  subjectId: string
  unitNumber: number
  title: string
  type: 'pdf' | 'ppt' | 'link'
  url: string
  uploadedBy: string
  uploadedAt: string // ISO
  size: string
}

export interface Assignment {
  id: string
  subjectId: string
  title: string
  description: string
  dueDate: string // ISO
  maxMarks: number
  createdAt: string
  unitNumber?: number
}

export interface Submission {
  id: string
  assignmentId: string
  studentId: string
  submittedAt: string
  fileName: string
  fileSize: string
  content: string
  marks?: number
  feedback?: string
  gradedAt?: string
}

export interface QuizQuestion {
  id: string
  text: string
  options: string[]
  correctIndex: number
  unitNumber: number
}

export interface Quiz {
  id: string
  subjectId: string
  title: string
  durationMinutes: number
  totalMarks: number
  questions: QuizQuestion[]
  openFrom: string
  openUntil: string
}

export interface QuizAttempt {
  id: string
  quizId: string
  studentId: string
  answers: number[] // selected index per question, -1 = skipped
  score: number
  total: number
  submittedAt: string
  timeTakenSec: number
}

export interface AttendanceRecord {
  id: string
  subjectId: string
  studentId: string
  date: string // YYYY-MM-DD
  status: AttendanceStatus
}

export interface Announcement {
  id: string
  title: string
  body: string
  category: 'exam' | 'academic' | 'event' | 'general'
  target: string // "All Students", "CSE Sem 5", ...
  postedBy: string
  postedAt: string // ISO
  pinned?: boolean
  approved: boolean
  branch?: BranchCode
  semester?: number
}

export interface User {
  id: string
  role: Role
  name: string
  email: string
  rollNo?: string // student
  facultyId?: string // faculty
  branch?: BranchCode
  semester?: number
  section?: string
  designation?: string // faculty
  avatarColor: string
}

export interface TimetableSlot {
  id: string
  day: number // 0=Mon..5=Sat
  start: string // "09:00"
  end: string // "10:00"
  subjectId?: string
  type: 'lecture' | 'lab' | 'free'
  room: string
}

export interface NoticeTarget {
  branch?: BranchCode
  semester?: number
}

// ---- Helper views ----
export interface SubjectWithProgress extends Subject {
  attended: number
  present: number
  absent: number
  leave: number
  percentage: number
  classesToReach75: number
}

export interface StudentAssignmentView extends Assignment {
  subjectName: string
  subjectCode: string
  submission?: Submission
  status: AssignmentStatus
  daysLeft: number
}

export interface FacultySubmissionView extends Submission {
  studentName: string
  rollNo: string
  assignmentTitle: string
  subjectName: string
}
