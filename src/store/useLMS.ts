import { create } from 'zustand'
import type {
  Announcement,
  Assignment,
  AttendanceRecord,
  AttendanceStatus,
  Quiz,
  QuizAttempt,
  Role,
  StudentAssignmentView,
  BranchCode,
  SubjectWithProgress,
  User,
} from '../types/lms'
import {
  announcements as seedAnnouncements,
  assignments as seedAssignments,
  attendanceRecords as seedAttendance,
  buildStudentAssignments,
  buildStudentSubjectProgress,
  departments,
  facultySubjects,
  getSubjectById,
  getUserById,
  quizAttempts as seedAttempts,
  quizzes as seedQuizzes,
  studentSubjects,
  subjectAssignments,
  subjectNotes,
  subjectQuizzes,
  subjectUnits,
  subjects,
  submissions as seedSubmissions,
  timetable,
  units,
  users as seedUsers,
} from '../data/mockData'
import { uid } from '../lib/utils'

export type Toast = { id: string; title: string; message?: string; tone: 'ok' | 'warn' | 'danger' | 'info' }

export type Page =
  | 'dashboard'
  | 'courses'
  | 'assignments'
  | 'attendance'
  | 'quiz'
  | 'admin'

interface LMSState {
  // auth
  currentUser: User | null
  role: Role
  login: (userId: string) => void
  switchRole: (role: Role) => void
  logout: () => void

  // navigation
  page: Page
  setPage: (p: Page) => void
  selectedSubjectId: string | null
  setSelectedSubject: (id: string | null) => void

  // data (mutable via actions)
  users: User[]
  announcements: Announcement[]
  assignments: Assignment[]
  submissions: typeof seedSubmissions
  attendance: AttendanceRecord[]
  quizzes: Quiz[]
  attempts: QuizAttempt[]

  // ui
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  toasts: Toast[]
  toast: (t: Omit<Toast, 'id'>) => void
  dismissToast: (id: string) => void

  // derived selectors
  getSubject: (id: string) => ReturnType<typeof getSubjectById>
  getUser: (id: string) => ReturnType<typeof getUserById>
  getUnits: (subjectId: string) => ReturnType<typeof subjectUnits>
  getNotes: (subjectId: string) => ReturnType<typeof subjectNotes>
  getAssignments: (subjectId: string) => ReturnType<typeof subjectAssignments>
  getQuizzes: (subjectId: string) => ReturnType<typeof subjectQuizzes>
  getStudentSubjects: () => ReturnType<typeof studentSubjects>
  getFacultySubjects: () => ReturnType<typeof facultySubjects>
  getStudentProgress: () => SubjectWithProgress[]
  getStudentAssignments: () => StudentAssignmentView[]
  getFacultyQueue: () => { assignment: Assignment; submissions: typeof seedSubmissions }[]

  // actions
  markAttendance: (subjectId: string, date: string, records: { studentId: string; status: AttendanceStatus }[]) => void
  submitAssignment: (assignmentId: string, fileName: string, fileSize: string, content: string) => void
  gradeSubmission: (submissionId: string, marks: number, feedback: string) => void
  createAssignment: (input: { subjectId: string; title: string; description: string; dueDate: string; maxMarks: number; unitNumber?: number }) => void
  recordAttempt: (quizId: string, answers: number[], timeTakenSec: number) => void
  postNotice: (input: { title: string; body: string; category: Announcement['category']; target: 'all' | 'branch'; branch?: BranchCode; semester?: number }) => void
  approveNotice: (id: string) => void
}

export const useLMS = create<LMSState>((set, get) => ({
  currentUser: null,
  role: 'student',
  login: (userId) => {
    const user = seedUsers.find((u) => u.id === userId) ?? seedUsers[0]
    set({ currentUser: user, role: user.role })
  },
  switchRole: (role) => {
    const preset = role === 'admin' ? seedUsers.find((u) => u.role === 'admin') : role === 'faculty' ? seedUsers.find((u) => u.role === 'faculty') : seedUsers.find((u) => u.role === 'student')
    set({ role, currentUser: preset ?? null })
    get().toast({
      tone: 'info',
      title: `Switched to ${role === 'admin' ? 'Admin / HOD' : role === 'faculty' ? 'Faculty' : 'Student'} view`,
      message: preset ? `Signed in as ${preset.name}` : undefined,
    })
  },
  logout: () => set({ currentUser: null }),

  page: 'dashboard',
  setPage: (page) => set({ page, sidebarOpen: false }),
  selectedSubjectId: null,
  setSelectedSubject: (selectedSubjectId) => set({ selectedSubjectId }),

  users: seedUsers,
  announcements: seedAnnouncements,
  assignments: seedAssignments,
  submissions: seedSubmissions,
  attendance: seedAttendance,
  quizzes: seedQuizzes,
  attempts: seedAttempts,

  sidebarOpen: false,
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  toasts: [],
  toast: (t) => {
    const id = uid()
    set((s) => ({ toasts: [...s.toasts, { ...t, id }] }))
    setTimeout(() => get().dismissToast(id), 4200)
  },
  dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

  getSubject: (id) => getSubjectById(id),
  getUser: (id) => getUserById(id),
  getUnits: (subjectId) => subjectUnits(subjectId),
  getNotes: (subjectId) => subjectNotes(subjectId),
  getAssignments: (subjectId) => subjectAssignments(subjectId, get().assignments),
  getQuizzes: (subjectId) => subjectQuizzes(subjectId, get().quizzes),
  getStudentSubjects: () => {
    const u = get().currentUser
    if (!u || u.role !== 'student') return []
    return studentSubjects(u)
  },
  getFacultySubjects: () => {
    const u = get().currentUser
    if (!u || u.role !== 'faculty') return []
    // Subject.facultyId stores the faculty *user* id (e.g. 'u_f1'), not the staff code
    // (e.g. 'FAC-101'), so match on u.id to align with the mock data.
    return facultySubjects(u.id)
  },
  getStudentProgress: () => {
    const u = get().currentUser
    if (!u || u.role !== 'student') return []
    // Pass the live store records so faculty-saved attendance reflects immediately
    // (the static seed array is a default, not the source of truth once mutated).
    return buildStudentSubjectProgress(u.id, u.branch ?? 'CSE', u.semester ?? 5, get().attendance)
  },
  getStudentAssignments: () => {
    const u = get().currentUser
    if (!u || u.role !== 'student') return []
    // Pass the live store arrays so a just-submitted assignment reflects immediately
    // (the static seeds are defaults, not the source of truth once mutated).
    return buildStudentAssignments(u.id, u.branch ?? 'CSE', u.semester ?? 5, get().assignments, get().submissions)
  },
  getFacultyQueue: () => {
    const u = get().currentUser
    if (!u || u.role !== 'faculty') return []
    const myAssignments = get()
      .getFacultySubjects()
      .flatMap((sub) => get().getAssignments(sub.id))
    return myAssignments
      .map((assignment) => ({
        assignment,
        submissions: get().submissions.filter((s) => s.assignmentId === assignment.id),
      }))
      .filter((q) => q.submissions.length > 0)
  },

  markAttendance: (subjectId, date, records) => {
    set((s) => {
      const existing = new Set(s.attendance.filter((r) => r.subjectId === subjectId && r.date === date).map((r) => r.studentId))
      const newRecs: AttendanceRecord[] = records
        .filter((r) => !existing.has(r.studentId))
        .map((r) => ({ id: uid(), subjectId, studentId: r.studentId, date, status: r.status }))
      const updated = s.attendance.map((r) => {
        const rec = records.find((x) => x.studentId === r.studentId)
        return r.subjectId === subjectId && r.date === date && rec ? { ...r, status: rec.status } : r
      })
      return { attendance: [...updated, ...newRecs] }
    })
    const sub = getSubjectById(subjectId)
    get().toast({ tone: 'ok', title: 'Attendance saved', message: `${sub?.code ?? subjectId} · ${date}` })
  },

  submitAssignment: (assignmentId, fileName, fileSize, content) => {
    const u = get().currentUser
    if (!u) return
    set((s) => ({
      submissions: [
        ...s.submissions,
        { id: uid(), assignmentId, studentId: u.id, submittedAt: new Date().toISOString(), fileName, fileSize, content },
      ],
    }))
    get().toast({ tone: 'ok', title: 'Assignment submitted', message: fileName })
  },

  gradeSubmission: (submissionId, marks, feedback) => {
    set((s) => ({
      submissions: s.submissions.map((sub) =>
        sub.id === submissionId ? { ...sub, marks, feedback, gradedAt: new Date().toISOString() } : sub,
      ),
    }))
    get().toast({ tone: 'ok', title: 'Submission graded', message: `${marks} marks recorded` })
  },

  createAssignment: (input) => {
    const u = get().currentUser
    if (!u) return
    set((s) => ({
      assignments: [
        ...s.assignments,
        { id: uid(), subjectId: input.subjectId, title: input.title, description: input.description, dueDate: input.dueDate, maxMarks: input.maxMarks, unitNumber: input.unitNumber, createdAt: new Date().toISOString() },
      ],
    }))
    const sub = getSubjectById(input.subjectId)
    get().toast({ tone: 'ok', title: 'Assignment published', message: `${sub?.code ?? ''} · ${input.title}` })
  },

  recordAttempt: (quizId, answers, timeTakenSec) => {
    const u = get().currentUser
    if (!u) return
    const quiz = seedQuizzes.find((q) => q.id === quizId)
    let score = 0
    if (quiz) {
      score = quiz.questions.reduce((acc, q, i) => (answers[i] === q.correctIndex ? acc + 1 : acc), 0)
    }
    const maxScore = quiz?.questions.length ?? answers.length
    const attempt: QuizAttempt = {
      id: uid(),
      quizId,
      studentId: u.id,
      answers,
      score,
      total: maxScore,
      submittedAt: new Date().toISOString(),
      timeTakenSec,
    }
    set((s) => ({ attempts: [...s.attempts, attempt] }))
    get().toast({ tone: 'ok', title: 'Quiz submitted', message: `Score: ${score}/${maxScore}` })
    return attempt
  },

  postNotice: (input) => {
    const u = get().currentUser
    if (!u) return
    const targetLabel =
      input.target === 'all' ? 'All Students' : `${input.branch ?? ''} Sem ${input.semester ?? ''}`.trim()
    const notice: Announcement = {
      id: uid(),
      title: input.title,
      body: input.body,
      category: input.category,
      target: targetLabel,
      postedBy: u.name,
      postedAt: new Date().toISOString(),
      approved: u.role === 'admin',
      branch: input.branch,
      semester: input.semester,
    }
    set((s) => ({ announcements: [notice, ...s.announcements] }))
    get().toast({
      tone: u.role === 'admin' ? 'ok' : 'info',
      title: u.role === 'admin' ? 'Notice published' : 'Notice sent for approval',
      message: targetLabel,
    })
  },

  approveNotice: (id) => {
    set((s) => ({ announcements: s.announcements.map((a) => (a.id === id ? { ...a, approved: true } : a)) }))
    get().toast({ tone: 'ok', title: 'Notice approved & published' })
  },
}))

// Re-export seed tables for components that need full data (admin analytics)
export const data = {
  departments,
  subjects,
  units,
  timetable,
}
