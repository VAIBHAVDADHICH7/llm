import { useMemo, useRef, useState } from 'react'
import {
  ClipboardList, FileText, Upload, CheckCircle2, XCircle, Clock, Plus, Search,
  Paperclip, Trash2, Award, ChevronRight, FileCheck2, FolderUp, Inbox,
} from 'lucide-react'
import { useLMS } from '../store/useLMS'
import { Badge, EmptyState, Progress, Avatar, AssignmentStatusBadge } from '../components/ui/primitives'
import { Modal } from '../components/ui/Modal'
import { formatDate, daysUntil, timeAgo, cn } from '../lib/utils'
import type { Assignment, StudentAssignmentView, Submission } from '../types/lms'

type StudentFilter = 'all' | 'pending' | 'submitted' | 'graded'

export function AssignmentsPage() {
  const s = useLMS()
  const user = s.currentUser
  if (!user) return null

  if (user.role === 'student') return <StudentAssignments />
  if (user.role === 'faculty') return <FacultyAssignments />
  return <AdminAssignments />
}

// ================================================================ STUDENT
function StudentAssignments() {
  const s = useLMS()
  const [filter, setFilter] = useState<StudentFilter>('all')
  const [query, setQuery] = useState('')
  const [submitFor, setSubmitFor] = useState<StudentAssignmentView | null>(null)

  const all = s.getStudentAssignments()
  const filtered = useMemo(() => {
    let list = all
    if (filter !== 'all') list = list.filter((a) => a.status === filter)
    if (query.trim()) {
      const q = query.trim().toLowerCase()
      list = list.filter((a) => a.title.toLowerCase().includes(q) || a.subjectName.toLowerCase().includes(q) || a.subjectCode.toLowerCase().includes(q))
    }
    return list
  }, [all, filter, query])

  const counts = {
    all: all.length,
    pending: all.filter((a) => a.status === 'pending').length,
    submitted: all.filter((a) => a.status === 'submitted').length,
    graded: all.filter((a) => a.status === 'graded').length,
  }

  const tabs: { key: StudentFilter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'pending', label: 'Pending' },
    { key: 'submitted', label: 'Submitted' },
    { key: 'graded', label: 'Graded' },
  ]

  return (
    <div className="animate-fadeIn space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">Assignments</h2>
          <p className="text-xs text-slate-400 mt-0.5">Track, submit and review your coursework.</p>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-col md:flex-row gap-3 md:items-center">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search assignments…" className="input pl-9" />
        </div>
        <div className="flex items-center gap-1.5 bg-slate-100 rounded-xl p-1 w-fit">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setFilter(t.key)}
              className={cn('px-3 py-1.5 rounded-lg text-xs font-semibold transition', filter === t.key ? 'bg-white shadow-sm text-brand' : 'text-slate-500 hover:text-slate-700')}
            >
              {t.label} <span className="ml-0.5 text-[10px] opacity-70">{counts[t.key]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="card"><EmptyState icon={Inbox} title="No assignments here" message="Nothing matches this filter right now." /></div>
      ) : (
        <div className="space-y-3">
          {filtered.map((a) => (
            <StudentAssignmentRow key={a.id} a={a} onSubmit={() => setSubmitFor(a)} />
          ))}
        </div>
      )}

      <SubmitModal assignment={submitFor} onClose={() => setSubmitFor(null)} />
    </div>
  )
}

function StudentAssignmentRow({ a, onSubmit }: { a: StudentAssignmentView; onSubmit: () => void }) {
  const s = useLMS()
  const overdue = a.daysLeft < 0
  const sub = a.submission
  return (
    <div className="card p-4 sm:p-5 flex items-start gap-4 animate-slideUp">
      <span className={cn('h-11 w-11 rounded-xl flex items-center justify-center shrink-0',
        a.status === 'graded' ? 'bg-ok/10 text-ok' : a.status === 'submitted' ? 'bg-warn/10 text-warn' : 'bg-accent/10 text-accent')}>
        {a.status === 'graded' ? <CheckCircle2 size={18} /> : a.status === 'submitted' ? <Clock size={18} /> : <FileText size={18} />}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="font-display font-bold text-sm text-slate-900">{a.title}</p>
          <AssignmentStatusBadge status={a.status} />
        </div>
        <p className="text-[11px] text-slate-400 mt-0.5">{a.subjectName} · <span className="font-mono">{a.subjectCode}</span> · {a.maxMarks} marks</p>
        <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">{a.description}</p>
        {sub && (
          <div className="mt-2.5 flex items-center gap-2 text-[11px] text-slate-500">
            <Paperclip size={12} className="text-slate-400" />
            <span className="font-medium text-slate-700 truncate">{sub.fileName}</span>
            <span className="text-slate-400">· {sub.fileSize} · {timeAgo(sub.submittedAt)}</span>
          </div>
        )}
        {sub?.marks !== undefined && (
          <div className="mt-2.5 flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <Award size={13} className="text-ok" />
              <span className="text-sm font-bold font-mono text-ok">{sub.marks}<span className="text-[10px] text-slate-400 font-normal">/{a.maxMarks}</span></span>
            </div>
            {sub.feedback && <span className="text-[11px] text-slate-500 truncate">“{sub.feedback}”</span>}
          </div>
        )}
      </div>
      <div className="shrink-0 flex flex-col items-end gap-2">
        {a.status === 'pending' ? (
          <>
            <Badge tone={overdue ? 'danger' : 'warn'}>{overdue ? `${-a.daysLeft}d overdue` : a.daysLeft === 0 ? 'Due today' : `${a.daysLeft}d left`}</Badge>
            <button className="btn btn-accent text-xs py-2" onClick={onSubmit}><Upload size={13} /> Submit</button>
          </>
        ) : a.status === 'submitted' ? (
          <Badge tone="info">Awaiting grade</Badge>
        ) : (
          <Badge tone="ok">Graded</Badge>
        )}
      </div>
    </div>
  )
}

function SubmitModal({ assignment, onClose }: { assignment: StudentAssignmentView | null; onClose: () => void }) {
  const s = useLMS()
  const [fileName, setFileName] = useState<string | null>(null)
  const [fileSize, setFileSize] = useState('')
  const [content, setContent] = useState('')
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  if (!assignment) return null

  const handleFile = (f: File | null | undefined) => {
    if (!f) return
    setFileName(f.name)
    const kb = f.size / 1024
    setFileSize(kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${Math.round(kb)} KB`)
  }

  const submit = () => {
    s.submitAssignment(assignment.id, fileName ?? 'submission.pdf', fileSize || '12 KB', content)
    setFileName(null); setContent('')
    onClose()
  }

  return (
    <Modal
      open={!!assignment}
      onClose={onClose}
      title={assignment.title}
      sub={`${assignment.subjectName} · due ${formatDate(assignment.dueDate)} · ${assignment.maxMarks} marks`}
      footer={
        <>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-accent" onClick={submit} disabled={!fileName}><Upload size={14} /> Submit assignment</button>
        </>
      }
    >
      <div className="space-y-4">
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files?.[0]) }}
          className={cn('border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition',
            dragging ? 'border-accent bg-accent/5' : 'border-slate-200 hover:border-accent/60 hover:bg-slate-50/60')}
        >
          {fileName ? (
            <>
              <span className="h-12 w-12 rounded-xl bg-ok/10 text-ok flex items-center justify-center mb-3"><FileCheck2 size={22} /></span>
              <p className="text-sm font-semibold text-slate-800">{fileName}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">{fileSize} · ready to submit</p>
              <button className="text-[11px] text-danger font-medium mt-2 flex items-center gap-1 hover:underline" onClick={(e) => { e.stopPropagation(); setFileName(null) }}>
                <Trash2 size={11} /> Remove
              </button>
            </>
          ) : (
            <>
              <span className="h-12 w-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-3"><FolderUp size={22} /></span>
              <p className="text-sm font-semibold text-slate-700">Drop your file here</p>
              <p className="text-[11px] text-slate-400 mt-0.5">or click to browse · PDF, DOCX, ZIP or image</p>
            </>
          )}
          <input ref={inputRef} type="file" className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />
        </div>

        <div>
          <label className="label">Submission notes (optional)</label>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={3} placeholder="Add a short note for your faculty…" className="input resize-none" />
        </div>
      </div>
    </Modal>
  )
}

// ================================================================ FACULTY
function FacultyAssignments() {
  const s = useLMS()
  const [query, setQuery] = useState('')
  const [createOpen, setCreateOpen] = useState(false)
  const [reviewFor, setReviewFor] = useState<Assignment | null>(null)

  const queue = s.getFacultyQueue()
  const mySubjects = s.getFacultySubjects()

  const myAssignments = useMemo(() => {
    const list = mySubjects.flatMap((sub) => s.getAssignments(sub.id).map((a) => ({ ...a, subjectName: sub.name, subjectCode: sub.code })))
    if (query.trim()) {
      const q = query.trim().toLowerCase()
      return list.filter((a) => a.title.toLowerCase().includes(q) || a.subjectName.toLowerCase().includes(q) || a.subjectCode.toLowerCase().includes(q))
    }
    return list
  }, [mySubjects, query, s])

  const totalUngraded = queue.reduce((a, q) => a + q.submissions.filter((x) => x.marks === undefined).length, 0)

  return (
    <div className="animate-fadeIn space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">Assignments</h2>
          <p className="text-xs text-slate-400 mt-0.5">Publish tasks and review student submissions.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setCreateOpen(true)}><Plus size={15} /> New assignment</button>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <div className="card p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">My Assignments</p>
          <p className="text-2xl font-bold font-display text-slate-900 mt-1">{myAssignments.length}</p>
          <p className="text-[11px] text-slate-400 mt-0.5">across {mySubjects.length} subjects</p>
        </div>
        <div className="card p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">To Grade</p>
          <p className={cn('text-2xl font-bold font-display mt-1', totalUngraded ? 'text-warn' : 'text-ok')}>{totalUngraded}</p>
          <p className="text-[11px] text-slate-400 mt-0.5">{totalUngraded ? 'awaiting review' : 'all caught up'}</p>
        </div>
        <div className="card p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Graded</p>
          <p className="text-2xl font-bold font-display text-ok mt-1">{queue.reduce((a, q) => a + q.submissions.filter((x) => x.marks !== undefined).length, 0)}</p>
          <p className="text-[11px] text-slate-400 mt-0.5">submissions marked</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search your assignments…" className="input pl-9" />
      </div>

      {myAssignments.length === 0 ? (
        <div className="card"><EmptyState icon={ClipboardList} title="No assignments yet" message="Create your first assignment for one of your subjects." /></div>
      ) : (
        <div className="card divide-y divide-line">
          {myAssignments.map((a) => {
            const subs = s.submissions.filter((x) => x.assignmentId === a.id)
            const ungraded = subs.filter((x) => x.marks === undefined).length
            const due = daysUntil(a.dueDate)
            return (
              <div key={a.id} className="px-5 py-4 flex items-center gap-4 hover:bg-slate-50/60 transition">
                <span className="h-10 w-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center shrink-0"><FileText size={17} /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-slate-800 truncate">{a.title}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{a.subjectName} · <span className="font-mono">{a.subjectCode}</span> · due {formatDate(a.dueDate)} · {a.maxMarks} marks</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge tone={due < 0 ? 'danger' : due <= 2 ? 'warn' : 'neutral'}>{due < 0 ? 'Overdue' : due === 0 ? 'Due today' : `${due}d left`}</Badge>
                  <button className="btn btn-outline text-xs py-2" onClick={() => setReviewFor(a)} disabled={subs.length === 0}>
                    <ClipboardList size={13} /> {subs.length} subs
                    {ungraded > 0 && <span className="h-4 min-w-4 px-1 rounded-full bg-warn text-white text-[9px] flex items-center justify-center">{ungraded}</span>}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <CreateAssignmentModal open={createOpen} onClose={() => setCreateOpen(false)} />
      {reviewFor && <ReviewModal assignment={reviewFor} onClose={() => setReviewFor(null)} />}
    </div>
  )
}

function CreateAssignmentModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const s = useLMS()
  const mySubjects = s.getFacultySubjects()
  const [subjectId, setSubjectId] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [maxMarks, setMaxMarks] = useState('20')

  // Keep subject in sync when subjects load
  const activeSubject = subjectId || mySubjects[0]?.id || ''
  const selected = s.getSubject(activeSubject)

  const publish = () => {
    if (!activeSubject || !title.trim() || !dueDate) return
    s.createAssignment({
      subjectId: activeSubject,
      title: title.trim(),
      description: description.trim() || 'Complete and submit before the deadline.',
      dueDate: new Date(dueDate + 'T23:59:00').toISOString(),
      maxMarks: Number(maxMarks) || 20,
    })
    setTitle(''); setDescription(''); setDueDate(''); setMaxMarks('20')
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="New assignment"
      sub={selected ? `${selected.name} · ${selected.code}` : undefined}
      footer={
        <>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={publish} disabled={!activeSubject || !title.trim() || !dueDate}><Plus size={14} /> Publish</button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="label">Subject</label>
          <select value={activeSubject} onChange={(e) => setSubjectId(e.target.value)} className="input">
            {mySubjects.map((sub) => <option key={sub.id} value={sub.id}>{sub.name} ({sub.code})</option>)}
          </select>
        </div>
        <div>
          <label className="label">Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. DBMS ER-Diagram Assignment" className="input" />
        </div>
        <div>
          <label className="label">Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Instructions for students…" className="input resize-none" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">Due date</label>
            <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="input" />
          </div>
          <div>
            <label className="label">Max marks</label>
            <input type="number" min={1} value={maxMarks} onChange={(e) => setMaxMarks(e.target.value)} className="input" />
          </div>
        </div>
      </div>
    </Modal>
  )
}

function ReviewModal({ assignment, onClose }: { assignment: Assignment; onClose: () => void }) {
  const s = useLMS()
  const subs = s.submissions.filter((x) => x.assignmentId === assignment.id)
  return (
    <Modal
      open
      onClose={onClose}
      size="xl"
      title={assignment.title}
      sub={`${s.getSubject(assignment.subjectId)?.name ?? ''} · ${subs.length} submission${subs.length !== 1 ? 's' : ''}`}
      footer={<button className="btn btn-ghost" onClick={onClose}>Close</button>}
    >
      {subs.length === 0 ? (
        <EmptyState icon={Inbox} title="No submissions yet" message="Students haven't submitted this assignment." />
      ) : (
        <div className="space-y-3">
          {subs.map((sub) => <ReviewRow key={sub.id} submission={sub} maxMarks={assignment.maxMarks} />)}
        </div>
      )}
    </Modal>
  )
}

function ReviewRow({ submission, maxMarks }: { submission: Submission; maxMarks: number }) {
  const s = useLMS()
  const student = s.getUser(submission.studentId)
  const [marks, setMarks] = useState(submission.marks?.toString() ?? '')
  const [feedback, setFeedback] = useState(submission.feedback ?? '')
  const graded = submission.marks !== undefined

  const save = () => {
    const m = Number(marks)
    if (isNaN(m) || m < 0 || m > maxMarks) return
    s.gradeSubmission(submission.id, m, feedback.trim() || 'Reviewed')
  }

  return (
    <div className="border border-line rounded-xl p-4">
      <div className="flex items-center gap-3 mb-3">
        <Avatar name={student?.name ?? '?'} color={student?.avatarColor} size="md" />
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold text-slate-800">{student?.name ?? 'Student'}</p>
          <p className="text-[10px] text-slate-400 font-mono">{student?.rollNo}</p>
        </div>
        <div className="text-right">
          {graded ? <Badge tone="ok">Graded</Badge> : <Badge tone="warn">Ungraded</Badge>}
          <p className="text-[10px] text-slate-400 mt-1">{timeAgo(submission.submittedAt)}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-3">
        <Paperclip size={12} className="text-slate-400" />
        <span className="font-medium text-slate-700 truncate">{submission.fileName}</span>
        <span className="text-slate-400">· {submission.fileSize}</span>
      </div>
      {submission.content && <p className="text-xs text-slate-500 bg-slate-50 rounded-lg p-3 mb-3 leading-relaxed">{submission.content}</p>}
      <div className="grid sm:grid-cols-[110px_1fr_auto] gap-3 items-end">
        <div>
          <label className="label">Marks / {maxMarks}</label>
          <input type="number" min={0} max={maxMarks} value={marks} onChange={(e) => setMarks(e.target.value)} className="input font-mono" />
        </div>
        <div>
          <label className="label">Feedback</label>
          <input value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="Short feedback…" className="input" />
        </div>
        <button className="btn btn-primary text-xs py-2.5" onClick={save} disabled={marks === '' || Number(marks) < 0 || Number(marks) > maxMarks}>
          {graded ? 'Update' : 'Grade'}
        </button>
      </div>
    </div>
  )
}

// ================================================================ ADMIN
function AdminAssignments() {
  const s = useLMS()
  const totalAssignments = s.assignments.length
  const totalSubs = s.submissions.length
  const graded = s.submissions.filter((x) => x.marks !== undefined).length
  const ungraded = totalSubs - graded
  const latest = [...s.assignments].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 6)

  return (
    <div className="animate-fadeIn space-y-5">
      <div>
        <h2 className="font-display text-xl font-bold text-slate-900">Assignments</h2>
        <p className="text-xs text-slate-400 mt-0.5">Institute-wide coursework overview.</p>
      </div>
      <div className="grid sm:grid-cols-3 gap-3">
        <div className="card p-5"><p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Total Assignments</p><p className="text-2xl font-bold font-display text-slate-900 mt-1">{totalAssignments}</p><p className="text-[11px] text-slate-400 mt-0.5">published across subjects</p></div>
        <div className="card p-5"><p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Submissions</p><p className="text-2xl font-bold font-display text-slate-900 mt-1">{totalSubs}</p><p className="text-[11px] text-slate-400 mt-0.5">{graded} graded · {ungraded} pending</p></div>
        <div className="card p-5"><p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Grading Rate</p><p className="text-2xl font-bold font-display text-ok mt-1">{totalSubs ? Math.round((graded / totalSubs) * 100) : 0}%</p><p className="text-[11px] text-slate-400 mt-0.5">of submissions reviewed</p></div>
      </div>
      <div className="card">
        <div className="flex items-center gap-2 px-5 py-4 border-b border-line">
          <ChevronRight size={16} className="text-accent" />
          <h3 className="font-display font-bold text-sm text-slate-900">Recently published</h3>
        </div>
        <div className="divide-y divide-line">
          {latest.map((a) => {
            const sub = s.getSubject(a.subjectId)
            const count = s.submissions.filter((x) => x.assignmentId === a.id).length
            return (
              <div key={a.id} className="px-5 py-3.5 flex items-center gap-3">
                <span className="h-9 w-9 rounded-lg bg-brand/10 text-brand flex items-center justify-center shrink-0"><FileText size={15} /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-slate-800 truncate">{a.title}</p>
                  <p className="text-[10px] text-slate-400">{sub?.name} · due {formatDate(a.dueDate)}</p>
                </div>
                <Badge tone="neutral">{count} subs</Badge>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
