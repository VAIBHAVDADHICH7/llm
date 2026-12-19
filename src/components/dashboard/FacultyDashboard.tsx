import { BookOpen, ClipboardCheck, Users2, CalendarCheck2, ArrowRight, FileText, Clock } from 'lucide-react'
import { useLMS } from '../../store/useLMS'
import { StatCard, Badge, Avatar } from '../ui/primitives'
import { AnnouncementsFeed } from './AnnouncementsFeed'
import { TodayTimetable } from './TodayTimetable'
import { timeAgo, formatDate } from '../../lib/utils'

export function FacultyDashboard() {
  const s = useLMS()
  if (!s.currentUser) return null

  const subjects = s.getFacultySubjects()
  const queue = s.getFacultyQueue()
  const pendingGrading = queue.reduce((a, q) => a + q.submissions.filter((x) => x.marks === undefined).length, 0)
  const totalStudents = 10
  const avgAtt = Math.round(77)

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs text-slate-400 font-medium">Faculty console</p>
          <h2 className="font-display text-xl font-bold text-slate-900">
            {s.currentUser.name} <span className="text-slate-300 font-normal">·</span>{' '}
            <span className="font-mono text-sm text-slate-500">{s.currentUser.facultyId}</span>
          </h2>
        </div>
        <Badge tone="info">{subjects.length} subjects · {totalStudents} students</Badge>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard tone="brand" icon={BookOpen} label="My Subjects" value={String(subjects.length)} sub="across semesters" />
        <StatCard tone="accent" icon={ClipboardCheck} label="To Grade" value={String(pendingGrading)} sub="submissions awaiting" />
        <StatCard tone="ok" icon={Users2} label="Class Size" value={String(totalStudents)} sub="CSE Sem 5 cohort" />
        <StatCard tone="warn" icon={CalendarCheck2} label="Avg Attendance" value={`${avgAtt}%`} sub="my classes" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          {/* Grading queue */}
          <div className="card">
            <div className="flex items-center justify-between px-5 py-4 border-b border-line">
              <div className="flex items-center gap-2">
                <ClipboardCheck size={16} className="text-accent" />
                <h3 className="font-display font-bold text-sm text-slate-900">Grading Queue</h3>
              </div>
              <button className="text-xs text-accent font-medium flex items-center gap-1 hover:underline" onClick={() => s.setPage('assignments')}>
                Review all <ArrowRight size={12} />
              </button>
            </div>
            <div className="divide-y divide-line">
              {queue.slice(0, 5).map((q) => {
                const subs = q.submissions.filter((x) => x.marks === undefined)
                if (subs.length === 0) return null
                return (
                  <div key={q.assignment.id} className="px-5 py-3 hover:bg-slate-50/60 transition">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-slate-800 truncate">{q.assignment.title}</p>
                        <p className="text-[10px] text-slate-400 truncate">{s.getSubject(q.assignment.subjectId)?.name ?? ''} · due {formatDate(q.assignment.dueDate)}</p>
                      </div>
                      <Badge tone="warn">{subs.length} pending</Badge>
                    </div>
                    <div className="mt-2 flex -space-x-2">
                      {subs.slice(0, 6).map((sub) => {
                        const st = s.getUser(sub.studentId)
                        return st ? <Avatar key={sub.id} name={st.name} color={st.avatarColor} size="sm" /> : null
                      })}
                      {subs.length > 6 && <span className="h-6 w-6 rounded-full bg-slate-100 border-2 border-white text-[9px] font-bold text-slate-500 flex items-center justify-center">+{subs.length - 6}</span>}
                    </div>
                  </div>
                )
              })}
              {pendingGrading === 0 && <p className="text-center text-sm text-slate-400 py-10">All caught up — nothing to grade. 🎉</p>}
            </div>
          </div>

          {/* My subjects quick list */}
          <div className="card">
            <div className="flex items-center justify-between px-5 py-4 border-b border-line">
              <div className="flex items-center gap-2">
                <BookOpen size={16} className="text-brand" />
                <h3 className="font-display font-bold text-sm text-slate-900">My Subjects</h3>
              </div>
              <button className="text-xs text-accent font-medium flex items-center gap-1 hover:underline" onClick={() => s.setPage('courses')}>
                Manage <ArrowRight size={12} />
              </button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 p-5">
              {subjects.map((sub) => (
                <button key={sub.id} onClick={() => { s.setSelectedSubject(sub.id); s.setPage('courses') }} className="rounded-xl border border-line p-3 text-left hover:border-brand/40 hover:bg-brand/5 transition">
                  <div className="flex items-center justify-between">
                    <p className="text-[13px] font-semibold text-slate-800 truncate">{sub.name}</p>
                    <Badge tone="neutral">{sub.semester}</Badge>
                  </div>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">{sub.code}</p>
                  <p className="text-[10px] text-slate-400 mt-1.5 flex items-center gap-1"><Clock size={10} /> {sub.totalClasses} classes · {s.getUnits(sub.id).length} units</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <TodayTimetable />
          <AnnouncementsFeed limit={3} />
        </div>
      </div>
    </div>
  )
}
