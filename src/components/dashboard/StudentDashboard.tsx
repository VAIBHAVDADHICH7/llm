import { BookOpen, ClipboardList, CalendarCheck2, Target, ArrowRight, AlertTriangle, FileText, Timer } from 'lucide-react'
import { useLMS } from '../../store/useLMS'
import { StatCard, Progress, Badge, EmptyState, Avatar } from '../ui/primitives'
import { AnnouncementsFeed } from './AnnouncementsFeed'
import { TodayTimetable } from './TodayTimetable'
import { formatDate, pct } from '../../lib/utils'

export function StudentDashboard() {
  const s = useLMS()
  const user = s.currentUser
  if (!user) return null

  const subjects = s.getStudentSubjects()
  const progress = s.getStudentProgress()
  const assignments = s.getStudentAssignments()
  const low = progress.filter((p) => p.percentage < 75)
  const avgAtt = progress.length ? Math.round(progress.reduce((a, p) => a + p.percentage, 0) / progress.length) : 0
  const pending = assignments.filter((a) => a.status === 'pending')
  const graded = assignments.filter((a) => a.status === 'graded')
  const attempts = s.attempts.filter((a) => a.studentId === s.currentUser!.id)

  return (
    <div className="space-y-5">
      {/* Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs text-slate-400 font-medium">Welcome back,</p>
          <h2 className="font-display text-xl font-bold text-slate-900">
            {user.name} <span className="text-slate-300 font-normal">·</span>{' '}
            <span className="font-mono text-sm text-slate-500">{user.rollNo}</span>
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone="brand">{user.branch} · Sem {user.semester}</Badge>
          {low.length > 0 && <Badge tone="danger"><AlertTriangle size={10} /> {low.length} below 75%</Badge>}
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard tone="brand" icon={BookOpen} label="Active Subjects" value={String(subjects.length)} sub="this semester" />
        <StatCard tone="accent" icon={ClipboardList} label="Pending Work" value={String(pending.length)} sub={pending.length ? `due soon` : 'all clear'} />
        <StatCard tone="ok" icon={CalendarCheck2} label="Avg Attendance" value={`${avgAtt}%`} sub={avgAtt >= 75 ? 'eligible' : 'below 75%'} />
        <StatCard tone="warn" icon={Target} label="Test Avg" value={`${attempts.length ? Math.round(attempts.reduce((a, x) => a + x.score / x.total, 0) / attempts.length * 100) : 0}%`} sub={`${attempts.length} attempts`} />
      </div>

      {/* Grid: progress + timetable, then assignments + announcements */}
      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          {/* Attendance progress */}
          <div className="card">
            <div className="flex items-center justify-between px-5 py-4 border-b border-line">
              <div className="flex items-center gap-2">
                <CalendarCheck2 size={16} className="text-ok" />
                <h3 className="font-display font-bold text-sm text-slate-900">Attendance Overview</h3>
              </div>
              <Badge tone={low.length ? 'danger' : 'ok'}>{low.length ? `${low.length} subject${low.length > 1 ? 's' : ''} below 75%` : 'All above 75%'}</Badge>
            </div>
            <div className="p-5 grid sm:grid-cols-2 gap-x-6 gap-y-4">
              {progress.map((p) => (
                <div key={p.id} className={p.percentage < 75 ? 'p-3 -m-1 rounded-xl bg-danger/5 border border-danger/15' : ''}>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-slate-800 truncate">{p.name}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{p.code}</p>
                    </div>
                    <span className={`text-sm font-bold font-mono ${p.percentage < 75 ? 'text-danger' : p.percentage >= 75 ? 'text-ok' : 'text-warn'}`}>{pct(p.percentage)}</span>
                  </div>
                  <Progress value={p.percentage} showLabel={false} />
                  <p className="text-[10px] text-slate-400 mt-1">
                    {p.attended}/{p.attended + p.absent + p.leave} attended · {p.absent} absent · {p.leave} leave
                    {p.percentage < 75 && <span className="text-danger font-semibold"> · need {p.classesToReach75} more</span>}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming / graded assignments */}
          <div className="card">
            <div className="flex items-center justify-between px-5 py-4 border-b border-line">
              <div className="flex items-center gap-2">
                <ClipboardList size={16} className="text-accent" />
                <h3 className="font-display font-bold text-sm text-slate-900">Assignments</h3>
              </div>
              <button className="text-xs text-accent font-medium flex items-center gap-1 hover:underline" onClick={() => s.setPage('assignments')}>
                View all <ArrowRight size={12} />
              </button>
            </div>
            {assignments.length === 0 ? (
              <EmptyState icon={ClipboardList} title="No assignments yet" message="Nothing on your plate. Enjoy!" />
            ) : (
              <div className="divide-y divide-line">
                {assignments.slice(0, 4).map((a) => (
                  <div key={a.id} className="px-5 py-3 flex items-center gap-3 hover:bg-slate-50/60 transition">
                    <span className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${a.status === 'graded' ? 'bg-ok/10 text-ok' : a.status === 'submitted' ? 'bg-warn/10 text-warn' : 'bg-danger/10 text-danger'}`}>
                      <FileText size={15} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-semibold text-slate-800 truncate">{a.title}</p>
                      <p className="text-[10px] text-slate-400 truncate">{a.subjectName} · due {formatDate(a.dueDate)}</p>
                    </div>
                    <div className="text-right shrink-0">
                      {a.status === 'graded' ? (
                        <p className="text-sm font-bold font-mono text-ok">{a.submission?.marks}<span className="text-[10px] text-slate-400">/{a.maxMarks}</span></p>
                      ) : a.status === 'submitted' ? (
                        <Badge tone="warn">Submitted</Badge>
                      ) : (
                        <Badge tone={a.daysLeft < 2 ? 'danger' : 'neutral'}>{a.daysLeft < 0 ? `${-a.daysLeft}d overdue` : a.daysLeft === 0 ? 'Due today' : `${a.daysLeft}d left`}</Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-5">
          <TodayTimetable />
          <AnnouncementsFeed limit={3} />
        </div>
      </div>

      {/* Recent quiz results */}
      {attempts.length > 0 && (
        <div className="card">
          <div className="flex items-center justify-between px-5 py-4 border-b border-line">
            <div className="flex items-center gap-2">
              <Timer size={16} className="text-violet-600" />
              <h3 className="font-display font-bold text-sm text-slate-900">Recent Test Results</h3>
            </div>
            <button className="text-xs text-accent font-medium flex items-center gap-1 hover:underline" onClick={() => s.setPage('quiz')}>
              Take a test <ArrowRight size={12} />
            </button>
          </div>
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {attempts.slice(-4).reverse().map((at) => {
              const quiz = s.quizzes.find((q) => q.id === at.quizId)
              const subj = quiz ? s.getSubject(quiz.subjectId) : null
              const scorePct = Math.round((at.score / at.total) * 100)
              return (
                <div key={at.id} className="rounded-xl border border-line p-3 hover:border-slate-300 transition">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-800 truncate">{subj?.name ?? 'Test'}</p>
                    <Avatar name={user.name} color={user.avatarColor} size="sm" />
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5">{quiz?.title}</p>
                  <div className="mt-2 flex items-end gap-1">
                    <span className={`text-xl font-bold font-mono ${scorePct >= 80 ? 'text-ok' : scorePct >= 50 ? 'text-warn' : 'text-danger'}`}>{at.score}</span>
                    <span className="text-xs text-slate-400 font-mono mb-0.5">/{at.total}</span>
                  </div>
                  <div className="mt-2"><Progress value={scorePct} showLabel={false} /></div>
                  <p className="text-[10px] text-slate-400 mt-1.5">{at.timeTakenSec ? `${Math.floor(at.timeTakenSec / 60)}m ${at.timeTakenSec % 60}s taken` : 'Completed'}</p>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
