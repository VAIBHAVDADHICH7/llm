import { useMemo, useState } from 'react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import {
  Users, GraduationCap, BookOpen, Megaphone, ClipboardCheck, CheckCheck,
  TrendingUp, AlertTriangle, Building2, Send,
} from 'lucide-react'
import { data, useLMS } from '../store/useLMS'
import { Badge, EmptyState, StatCard } from '../components/ui/primitives'
import { timeAgo } from '../lib/utils'
import type { BranchCode } from '../types/lms'

const BRANCHES: BranchCode[] = ['CSE', 'AIDS', 'CIVIL', 'MECH', 'EE', 'ECE']

export function AdminPage() {
  const s = useLMS()
  const students = s.users.filter((u) => u.role === 'student')
  const faculty = s.users.filter((u) => u.role === 'faculty')
  const subjects = data.subjects
  const attendance = s.attendance

  // Avg attendance overall + per branch
  const branchData = useMemo(() => {
    return BRANCHES.map((code) => {
      const branchStudents = students.filter((st) => st.branch === code).map((st) => st.id)
      const recs = attendance.filter((r) => branchStudents.includes(r.studentId))
      const present = recs.filter((r) => r.status === 'present' || r.status === 'leave').length
      const att = recs.length ? Math.round((present / recs.length) * 100) : 0
      return { short: code, att, full: code }
    })
  }, [students, attendance])

  const avgAttendance = branchData.length ? Math.round(branchData.reduce((a, b) => a + b.att, 0) / branchData.length) : 0
  const submissions = s.submissions
  const graded = submissions.filter((x) => x.marks !== undefined).length

  const notices = s.announcements.filter((a) => a.approved)
  const pending = s.announcements.filter((a) => !a.approved)
  const published = s.announcements.filter((a) => a.approved)

  // Active courses (subjects with recent attendance or assignments)
  const activeCourses = useMemo(() => {
    return subjects.map((sub) => {
      const recs = attendance.filter((r) => r.subjectId === sub.id)
      const present = recs.filter((r) => r.status === 'present' || r.status === 'leave').length
      const att = recs.length ? Math.round((present / recs.length) * 100) : 0
      const assignments = s.assignments.filter((a) => a.subjectId === sub.id).length
      const facultyUser = s.getUser(sub.facultyId ?? '')
      return { sub, att, assignments, facultyName: facultyUser?.name ?? '—' }
    })
  }, [subjects, attendance, s])

  const [noticeOpen, setNoticeOpen] = useState(false)

  return (
    <div className="animate-fadeIn space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">Admin & Management</h2>
          <p className="text-xs text-slate-400 mt-0.5">Institute-wide analytics, active courses and official notices.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setNoticeOpen(true)}><Megaphone size={15} /> Post official notice</button>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={GraduationCap} label="Total Students" value={String(students.length)} tone="brand" />
        <StatCard icon={Users} label="Faculty" value={String(faculty.length)} tone="accent" />
        <StatCard icon={BookOpen} label="Active Courses" value={String(subjects.length)} tone="warn" />
        <StatCard icon={TrendingUp} label="Avg Attendance" value={`${avgAttendance}%`} tone={avgAttendance >= 75 ? 'ok' : 'warn'} />
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Attendance by department */}
        <div className="card lg:col-span-2 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Attendance by Department</h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Average present rate across all recorded classes</p>
            </div>
            <Badge tone="brand"><Building2 size={11} /> RTU</Badge>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={branchData} barSize={36}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="short" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: 'rgba(37,99,235,0.05)' }} contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', fontSize: 12 }} formatter={(v) => [`${v}%`, 'Attendance']} />
                <Bar dataKey="att" radius={[6, 6, 0, 0]} fill="#2563EB" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pending approvals */}
        <div className="card p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-800">Pending Approvals</h3>
            <Badge tone={pending.length ? 'warn' : 'ok'}>{pending.length ? pending.length : '0'}</Badge>
          </div>
          {pending.length === 0 ? (
            <div className="flex-1 flex items-center justify-center"><EmptyState icon={CheckCheck} title="All caught up" message="No notices waiting for approval." /></div>
          ) : (
            <div className="space-y-3">
              {pending.map((a) => (
                <div key={a.id} className="rounded-xl border border-warn/30 bg-warn/5 p-3">
                  <div className="flex items-start gap-2">
                    <AlertTriangle size={13} className="text-warn mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold text-slate-800 leading-snug">{a.title}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{a.postedBy} · {timeAgo(a.postedAt)}</p>
                    </div>
                  </div>
                  <button className="btn btn-primary w-full mt-3 text-[11px] py-2" onClick={() => s.approveNotice(a.id)}>
                    <CheckCheck size={13} /> Approve & publish
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Active courses table */}
      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-line flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800">Active Courses</h3>
            <p className="text-[10px] text-slate-400 mt-0.5">All subjects across departments with live stats</p>
          </div>
          <Badge tone="neutral"><ClipboardCheck size={11} /> {subjects.length} courses</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase tracking-wide text-slate-400 border-b border-line">
                <th className="px-5 py-3 font-semibold">Course</th>
                <th className="px-5 py-3 font-semibold">Code</th>
                <th className="px-5 py-3 font-semibold">Faculty</th>
                <th className="px-5 py-3 font-semibold">Assignments</th>
                <th className="px-5 py-3 font-semibold">Attendance</th>
                <th className="px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {activeCourses.map(({ sub, att, assignments, facultyName }) => (
                <tr key={sub.id} className="border-b border-line last:border-0 hover:bg-slate-50/60 transition">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="h-8 w-8 rounded-lg flex items-center justify-center text-white text-[11px] font-bold shrink-0" style={{ background: sub.color }}>{sub.shortName.slice(0, 2).toUpperCase()}</span>
                      <div>
                        <p className="text-[12px] font-semibold text-slate-800">{sub.name}</p>
                        <p className="text-[10px] text-slate-400">{sub.branch} · Sem {sub.semester} · {sub.credits} cr</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 font-mono text-[11px] text-slate-500">{sub.code}</td>
                  <td className="px-5 py-3 text-[11px] text-slate-600">{facultyName}</td>
                  <td className="px-5 py-3 text-[11px] text-slate-600">{assignments}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2 w-32">
                      <div className="h-1.5 flex-1 rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${att}%`, background: att >= 75 ? '#10B981' : att >= 60 ? '#F59E0B' : '#EF4444' }} />
                      </div>
                      <span className="text-[11px] font-mono font-bold text-slate-600">{att}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3"><Badge tone={att >= 75 ? 'ok' : att >= 60 ? 'warn' : 'danger'}>{att >= 75 ? 'Healthy' : att >= 60 ? 'Watch' : 'At risk'}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Notice composer */}
      {noticeOpen && <NoticeComposer onClose={() => setNoticeOpen(false)} />}
    </div>
  )
}

// ================================================================ NOTICE COMPOSER
function NoticeComposer({ onClose }: { onClose: () => void }) {
  const s = useLMS()
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [category, setCategory] = useState<'exam' | 'academic' | 'event' | 'general'>('academic')
  const [target, setTarget] = useState<'all' | 'branch'>('all')
  const [branch, setBranch] = useState<BranchCode>('CSE')
  const [semester, setSemester] = useState(5)

  const publish = () => {
    if (!title.trim() || !body.trim()) {
      s.toast({ tone: 'danger', title: 'Missing fields', message: 'Title and message are required.' })
      return
    }
    s.postNotice({ title: title.trim(), body: body.trim(), category, target, branch: target === 'branch' ? branch : undefined, semester: target === 'branch' ? semester : undefined })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-fadeIn" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-pop animate-slideUp max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-4 border-b border-line flex items-center justify-between">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">Post Official Notice</h3>
            <p className="text-[11px] text-slate-400">Published instantly to the chosen audience.</p>
          </div>
          <button className="text-slate-400 hover:text-slate-600" onClick={onClose}>✕</button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="label">Title</label>
            <input className="input" placeholder="e.g. RTU Practical Exam Schedule" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <div>
            <label className="label">Message</label>
            <textarea className="input min-h-[110px] resize-y" placeholder="Write the notice body..." value={body} onChange={(e) => setBody(e.target.value)} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Category</label>
              <select className="input" value={category} onChange={(e) => setCategory(e.target.value as typeof category)}>
                <option value="academic">Academic</option>
                <option value="exam">Exam</option>
                <option value="event">Event</option>
                <option value="general">General</option>
              </select>
            </div>
            <div>
              <label className="label">Audience</label>
              <select className="input" value={target} onChange={(e) => setTarget(e.target.value as typeof target)}>
                <option value="all">All Students</option>
                <option value="branch">Specific Branch</option>
              </select>
            </div>
          </div>

          {target === 'branch' && (
            <div className="grid grid-cols-2 gap-4 animate-fadeIn">
              <div>
                <label className="label">Branch</label>
                <select className="input" value={branch} onChange={(e) => setBranch(e.target.value as BranchCode)}>
                  {BRANCHES.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Semester</label>
                <select className="input" value={semester} onChange={(e) => setSemester(Number(e.target.value))}>
                  {Array.from({ length: 8 }, (_, i) => <option key={i + 1} value={i + 1}>Sem {i + 1}</option>)}
                </select>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-1">
            <Send size={12} />
            {target === 'all' ? 'Will be sent to all students.' : `Will be sent to ${branch} Sem ${semester}.`}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-line flex justify-end gap-2">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={publish}><Megaphone size={14} /> Publish notice</button>
        </div>
      </div>
    </div>
  )
}
