import { useMemo, useState } from 'react'
import {
  CalendarDays, CheckCircle2, XCircle, UserX, ListChecks, TrendingUp, AlertTriangle,
  ClipboardCheck, CheckCheck,
} from 'lucide-react'
import { useLMS } from '../store/useLMS'
import { Badge, EmptyState, Progress, Avatar } from '../components/ui/primitives'
import { cn, formatDate, todayISO } from '../lib/utils'
import type { AttendanceStatus, Subject } from '../types/lms'

export function AttendancePage() {
  const s = useLMS()
  const user = s.currentUser
  if (!user) return null
  if (user.role === 'faculty') return <FacultyAttendance />
  return <StudentAttendance />
}

// ================================================================ FACULTY
function FacultyAttendance() {
  const s = useLMS()
  const mySubjects = s.getFacultySubjects()
  const [subjectId, setSubjectId] = useState(mySubjects[0]?.id ?? '')
  const [date, setDate] = useState(todayISO())
  const [marks, setMarks] = useState<Record<string, AttendanceStatus>>({})

  const subject = s.getSubject(subjectId)
  const students = useMemo(() => s.users.filter((st) => st.role === 'student' && st.branch === subject?.branch && st.semester === subject?.semester), [s, subject])

  const markAll = (status: AttendanceStatus) => {
    const next: Record<string, AttendanceStatus> = {}
    students.forEach((st) => { next[st.id] = status })
    setMarks(next)
  }

  const save = () => {
    const entries = Object.entries(marks)
    if (entries.length === 0) return
    s.markAttendance(subjectId, date, entries.map(([studentId, status]) => ({ studentId, status })))
    s.toast({ tone: 'ok', title: 'Attendance saved', message: `Marked ${entries.length} students for ${subject?.name ?? 'subject'} on ${formatDate(date)}.` })
    setMarks({})
  }

  if (mySubjects.length === 0) {
    return <div className="card"><EmptyState icon={ListChecks} title="No subjects assigned" message="You don't teach any subjects this semester." /></div>
  }

  const counted = Object.values(marks).filter((v) => v !== 'absent').length

  return (
    <div className="animate-fadeIn space-y-5">
      <div>
        <h2 className="font-display text-xl font-bold text-slate-900">Attendance</h2>
        <p className="text-xs text-slate-400 mt-0.5">Mark and review your class roster.</p>
      </div>

      {/* Controls */}
      <div className="card p-4 flex flex-col lg:flex-row gap-3 lg:items-end">
        <div className="flex-1">
          <label className="label">Subject</label>
          <select value={subjectId} onChange={(e) => { setSubjectId(e.target.value); setMarks({}) }} className="input">
            {mySubjects.map((sub) => <option key={sub.id} value={sub.id}>{sub.name} ({sub.code})</option>)}
          </select>
        </div>
        <div>
          <label className="label">Class date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input" />
        </div>
        <div className="flex gap-2 flex-wrap">
          <button className="btn btn-outline text-xs py-2.5" onClick={() => markAll('present')}><CheckCheck size={13} /> Mark all present</button>
          <button className="btn btn-primary text-xs py-2.5" onClick={save} disabled={counted === 0}><ClipboardCheck size={13} /> Save ({counted})</button>
        </div>
      </div>

      {/* Quick summary */}
      <div className="flex flex-wrap gap-2">
        <Badge tone="ok">{Object.values(marks).filter((v) => v === 'present').length} present</Badge>
        <Badge tone="danger">{Object.values(marks).filter((v) => v === 'absent').length} absent</Badge>
        <Badge tone="warn">{Object.values(marks).filter((v) => v === 'leave').length} on leave</Badge>
        {students.length - Object.keys(marks).length > 0 && <Badge tone="neutral">{students.length - Object.keys(marks).length} unmarked</Badge>}
      </div>

      {/* Roster */}
      <div className="card overflow-hidden">
        <div className="px-5 py-3.5 border-b border-line flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CalendarDays size={15} className="text-accent" />
            <h3 className="font-display font-bold text-sm text-slate-900">Roster · {formatDate(date)}</h3>
          </div>
          <span className="text-[10px] text-slate-400">{students.length} students</span>
        </div>
        {students.length === 0 ? (
          <EmptyState icon={UserX} title="No students" message="No students match this subject's branch & semester." />
        ) : (
          <div className="divide-y divide-line">
            {students.map((st) => {
              const mark = marks[st.id] ?? 'unmarked'
              return (
                <div key={st.id} className="px-5 py-3 flex items-center gap-3">
                  <Avatar name={st.name} color={st.avatarColor} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold text-slate-800 truncate">{st.name}</p>
                    <p className="text-[10px] text-slate-400 font-mono">{st.rollNo}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {(['present', 'absent', 'leave'] as const).map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setMarks((m) => ({ ...m, [st.id]: opt }))}
                        className={cn('px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition flex items-center gap-1',
                          mark === opt
                            ? opt === 'present' ? 'bg-ok text-white border-ok'
                              : opt === 'absent' ? 'bg-danger text-white border-danger'
                                : 'bg-warn text-white border-warn'
                            : 'bg-white text-slate-500 border-line hover:border-slate-300')}
                      >
                        {opt === 'present' ? <CheckCircle2 size={12} /> : opt === 'absent' ? <XCircle size={12} /> : <UserX size={12} />}
                        {opt === 'present' ? 'Present' : opt === 'absent' ? 'Absent' : 'Leave'}
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

// ================================================================ STUDENT
function StudentAttendance() {
  const s = useLMS()
  const subjects = s.getStudentSubjects()
  const progress = s.getStudentProgress()

  const overall = useMemo(() => {
    if (progress.length === 0) return 0
    const total = progress.reduce((a, p) => a + p.attended, 0)
    const present = progress.reduce((a, p) => a + p.present, 0)
    return total ? Math.round((present / total) * 100) : 0
  }, [progress])

  const below = progress.filter((p) => p.percentage < 75)

  return (
    <div className="animate-fadeIn space-y-5">
      <div>
        <h2 className="font-display text-xl font-bold text-slate-900">Attendance</h2>
        <p className="text-xs text-slate-400 mt-0.5">Your subject-wise progress and eligibility health.</p>
      </div>

      {/* Overall */}
      <div className="grid sm:grid-cols-3 gap-3">
        <div className="card p-5 col-span-1 sm:col-span-3">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Overall Attendance</p>
              <p className="text-2xl font-bold font-display text-slate-900 mt-0.5">{overall}%</p>
            </div>
            {overall >= 75 ? (
              <Badge tone="ok"><TrendingUp size={12} /> Eligible</Badge>
            ) : (
              <Badge tone="danger"><AlertTriangle size={12} /> Below 75%</Badge>
            )}
          </div>
          <Progress value={overall} />
          <p className="text-[11px] text-slate-400 mt-2">{progress.reduce((a, p) => a + p.present, 0)} present of {progress.reduce((a, p) => a + p.attended, 0)} classes this semester</p>
        </div>
      </div>

      {/* At-risk callout */}
      {below.length > 0 && (
        <div className="rounded-2xl border border-danger/25 bg-danger/5 p-4 flex gap-3">
          <span className="h-9 w-9 rounded-xl bg-danger/15 text-danger flex items-center justify-center shrink-0"><AlertTriangle size={17} /></span>
          <div>
            <p className="text-[13px] font-bold text-danger">{below.length} subject{below.length !== 1 ? 's' : ''} below the 75% eligibility threshold</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Rajasthan Technical University requires 75% attendance to sit internal exams. Attend the classes noted below to recover.</p>
          </div>
        </div>
      )}

      {/* Subject progress */}
      {subjects.length === 0 ? (
        <div className="card"><EmptyState icon={ListChecks} title="No subjects" message="No subjects found for your branch & semester." /></div>
      ) : (
        <div className="grid md:grid-cols-2 gap-3">
          {subjects.map((sub) => {
            const p = progress.find((x) => x.id === sub.id)
            if (!p) return null
            const atRisk = p.percentage < 75
            return (
              <div key={sub.id} className="card p-5 flex flex-col">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <p className="text-[13px] font-bold text-slate-900">{sub.name}</p>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">{sub.code}</p>
                  </div>
                  <span className={cn('text-lg font-bold font-mono', atRisk ? 'text-danger' : 'text-ok')}>{p.percentage}%</span>
                </div>
                <Progress value={p.percentage} showLabel={false} />
                <div className="flex items-center justify-between mt-3 text-[11px] text-slate-500">
                  <span>{p.present} present · {p.absent} absent · {p.leave} leave of {p.attended} classes</span>
                  {atRisk ? (
                    <Badge tone="danger">{p.classesToReach75} class{p.classesToReach75 !== 1 ? 'es' : ''} to 75%</Badge>
                  ) : (
                    <Badge tone="ok">Safe</Badge>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
