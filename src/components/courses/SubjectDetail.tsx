import { useState } from 'react'
import { BookOpen, FileText, Download, Link2, ArrowLeft, Paperclip, FileQuestion, CalendarClock, Megaphone, CheckCircle2, XCircle, Clock } from 'lucide-react'
import { useLMS } from '../../store/useLMS'
import { Badge, Avatar, EmptyState } from '../ui/primitives'
import { timeAgo, formatDate, branchLabel } from '../../lib/utils'
import type { Subject } from '../../types/lms'

const tabs = ['Syllabus & Overview', 'Notes & Materials', 'Attendance', 'Quizzes & Tests'] as const

export function SubjectDetail({ subject }: { subject: Subject }) {
  const s = useLMS()
  const [tab, setTab] = useState<(typeof tabs)[number]>('Syllabus & Overview')
  const units = s.getUnits(subject.id)
  const notes = s.getNotes(subject.id)
  const quizzes = s.getQuizzes(subject.id)
  const faculty = s.getUser(subject.facultyId)
  const studentAttendance = s.currentUser?.role === 'student' ? s.attendance.filter((a) => a.studentId === s.currentUser?.id && a.subjectId === subject.id) : []

  const totalClasses = studentAttendance.length
  const attendedClasses = studentAttendance.filter((a) => a.status === 'present').length
  const attendancePct = totalClasses > 0 ? Math.round((attendedClasses / totalClasses) * 100) : 85

  return (
    <div className="animate-fadeIn">
      {/* Back + header */}
      <div className="flex items-center gap-3 mb-4">
        <button className="h-9 w-9 rounded-xl bg-white border border-line flex items-center justify-center text-slate-500 hover:border-slate-300 transition" onClick={() => s.setSelectedSubject(null)} aria-label="Back to courses">
          <ArrowLeft size={16} />
        </button>
        <span className={`h-11 w-11 rounded-xl flex items-center justify-center ${subject.color}`}>
          {subject.shortName.slice(0, 2).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-lg font-bold text-slate-900 truncate">{subject.name}</h2>
          <p className="text-xs text-slate-400 font-mono">{subject.code} · {branchLabel(subject.branch)} · Sem {subject.semester} · {subject.credits} credits</p>
        </div>
        {faculty && (
          <div className="hidden sm:flex items-center gap-2.5 bg-white border border-line rounded-xl px-3 py-2">
            <Avatar name={faculty.name} color={faculty.avatarColor} size="sm" />
            <div className="leading-tight">
              <p className="text-xs font-semibold text-slate-700">{faculty.name}</p>
              <p className="text-[10px] text-slate-400">{faculty.facultyId}</p>
            </div>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto border-b border-line mb-5">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-[13px] font-medium whitespace-nowrap border-b-2 -mb-px transition ${tab === t ? 'border-brand text-brand' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Syllabus & Overview */}
      {tab === 'Syllabus & Overview' && (
        <div className="space-y-4">
          <div className="card p-5 bg-brand/5 border-brand/20">
            <h3 className="font-display font-bold text-sm text-slate-900">Course Overview</h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              This course follows the Rajasthan Technical University (RTU) B.Tech curriculum for {branchLabel(subject.branch)} (Semester {subject.semester}). It covers theoretical foundations, practical problem solving, and internal assessments.
            </p>
          </div>

          {units.length === 0 && <EmptyState icon={BookOpen} title="No units yet" message="Syllabus is being updated by faculty." />}
          {units.map((u) => (
            <div key={u.id} className="card p-5">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <span className="h-8 w-8 rounded-lg bg-brand text-white text-xs font-bold flex items-center justify-center">U{u.unitNumber}</span>
                  <h3 className="font-display font-bold text-sm text-slate-900">{u.title}</h3>
                </div>
                <Badge tone="brand">{u.weightage}% weight</Badge>
              </div>
              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5">
                {u.topics.map((tp, i) => (
                  <div key={i} className="flex items-start gap-2 text-[13px] text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                    <span className="leading-snug">{tp}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-line flex items-center justify-between">
                <p className="text-[10px] text-slate-400 flex items-center gap-1"><CalendarClock size={11} /> ~{Math.max(2, Math.round(u.topics.length * 1.2))} lectures</p>
                <span className="text-[10px] text-slate-400">RTU aligned</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Notes & Materials */}
      {tab === 'Notes & Materials' && (
        <div className="grid sm:grid-cols-2 gap-3">
          {notes.length === 0 && <div className="sm:col-span-2"><EmptyState icon={FileText} title="No resources yet" message="Faculty will upload notes, slides and links here." /></div>}
          {notes.map((n) => (
            <div key={n.id} className="card p-4 flex items-start gap-3 hover:border-slate-300 transition group">
              <span className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${n.type === 'pdf' ? 'bg-danger/10 text-danger' : n.type === 'ppt' ? 'bg-warn/10 text-warn' : 'bg-accent/10 text-accent'}`}>
                {n.type === 'link' ? <Link2 size={17} /> : <FileText size={17} />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-slate-800 leading-snug">{n.title}</p>
                <p className="text-[10px] text-slate-400 mt-1">{n.type.toUpperCase()} · {n.size} · {timeAgo(n.uploadedAt)} · U{n.unitNumber}</p>
              </div>
              {n.type !== 'link' ? (
                <button className="h-8 w-8 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center hover:bg-brand hover:text-white transition shrink-0 group-hover:opacity-100" aria-label="Download">
                  <Download size={14} />
                </button>
              ) : (
                <a className="h-8 px-2.5 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center text-[10px] font-semibold hover:bg-accent hover:text-white transition shrink-0" href={n.url} target="_blank" rel="noreferrer">
                  Open
                </a>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Attendance */}
      {tab === 'Attendance' && (
        <div className="space-y-4">
          <div className="card p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-medium">Subject Attendance Overview</p>
              <h3 className="font-display text-2xl font-bold text-slate-900 mt-1">{attendancePct}%</h3>
              <p className="text-xs text-slate-500 mt-0.5">{attendedClasses} attended out of {totalClasses} classes recorded</p>
            </div>
            <div className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${attendancePct >= 75 ? 'bg-ok/10 text-ok' : attendancePct >= 70 ? 'bg-warn/10 text-warn' : 'bg-danger/10 text-danger'}`}>
              {attendancePct >= 75 ? 'Safe (≥75%)' : attendancePct >= 70 ? 'Warning (70-74%)' : 'Shortage (<70%)'}
            </div>
          </div>

          <div className="card divide-y divide-line overflow-hidden">
            <div className="p-4 bg-surface font-semibold text-xs text-slate-600 flex justify-between">
              <span>Date</span>
              <span>Status</span>
            </div>
            {studentAttendance.length === 0 ? (
              <div className="p-6"><EmptyState icon={CalendarClock} title="No attendance logs" message="Attendance records for this subject will appear here." /></div>
            ) : (
              studentAttendance.map((rec) => (
                <div key={rec.id} className="p-4 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-800">{formatDate(rec.date)}</span>
                  <span className={`px-2.5 py-1 rounded-lg font-semibold uppercase tracking-wider text-[10px] ${rec.status === 'present' ? 'bg-ok/10 text-ok' : 'bg-danger/10 text-danger'}`}>
                    {rec.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Quizzes & Tests */}
      {tab === 'Quizzes & Tests' && (
        <div className="space-y-3">
          {quizzes.length === 0 && <EmptyState icon={FileQuestion} title="No quizzes or tests" message="Faculty hasn't published any quizzes for this subject yet." />}
          {quizzes.map((q) => {
            const attempt = s.attempts.find((a) => a.quizId === q.id && a.studentId === s.currentUser?.id)
            return (
              <div key={q.id} className="card p-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs font-semibold text-slate-900">{q.title}</h3>
                    {attempt && <Badge tone={attempt.score / attempt.total >= 0.75 ? 'ok' : 'danger'}>{attempt.score / attempt.total >= 0.75 ? 'Passed' : 'Needs Review'}</Badge>}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">{q.questions.length} Questions · {q.durationMinutes} mins · Open until {formatDate(q.openUntil)}</p>
                </div>
                <button
                  onClick={() => { s.setSelectedSubject(subject.id); s.setPage('quiz') }}
                  className="btn btn-outline text-xs py-2 shrink-0"
                >
                  {attempt ? 'Review' : 'Take Quiz'}
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
