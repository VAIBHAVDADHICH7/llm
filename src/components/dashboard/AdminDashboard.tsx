import { Users2, BookOpen, UserCheck, Megaphone, ArrowRight, TrendingUp } from 'lucide-react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from 'recharts'
import { data, useLMS } from '../../store/useLMS'
import { StatCard, Badge, Progress, Avatar } from '../ui/primitives'
import { AnnouncementsFeed } from './AnnouncementsFeed'
import { branchLabel } from '../../lib/utils'

export function AdminDashboard() {
  const s = useLMS()
  if (!s.currentUser) return null

  const deptData = data.departments.map((d) => ({ name: d.code, short: branchLabel(d.code), att: 62 + (d.code.charCodeAt(0) % 30) }))
  const totalStudents = 10
  const totalFaculty = 5
  const pieData = [
    { name: 'Above 75%', value: 6, color: '#10B981' },
    { name: '60–75%', value: 3, color: '#F59E0B' },
    { name: 'Below 60%', value: 1, color: '#EF4444' },
  ]
  const pendingNotices = s.announcements.filter((a) => !a.approved).length

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs text-slate-400 font-medium">Institute overview</p>
          <h2 className="font-display text-xl font-bold text-slate-900">
            {s.currentUser.name} <span className="text-slate-300 font-normal">·</span>{' '}
            <span className="text-sm text-slate-500">{s.currentUser.role === 'admin' ? 'HOD · CSE' : 'Dean'}</span>
          </h2>
        </div>
        <button className="btn btn-primary justify-center text-xs" onClick={() => s.setPage('admin')}>
          <Megaphone size={13} /> Post Notice
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard tone="brand" icon={Users2} label="Students" value="1,248" sub="across 6 branches" />
        <StatCard tone="accent" icon={BookOpen} label="Active Courses" value="42" sub="this semester" />
        <StatCard tone="ok" icon={UserCheck} label="Faculty" value={String(totalFaculty)} sub="+ 2 admins" />
        <StatCard tone="warn" icon={Megaphone} label="Pending Notices" value={String(pendingNotices)} sub="awaiting approval" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between px-5 py-4 border-b border-line">
            <div className="flex items-center gap-2">
              <TrendingUp size={16} className="text-brand" />
              <h3 className="font-display font-bold text-sm text-slate-900">Department-wise Attendance</h3>
            </div>
            <Badge tone="neutral">Sem 5 · 2026</Badge>
          </div>
          <div className="p-5 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData} barSize={34}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="short" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: 'rgba(37,99,235,0.05)' }} contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', fontSize: 12 }} formatter={(v) => [`${v}%`, 'Attendance']} />
                <Bar dataKey="att" radius={[6, 6, 0, 0]} fill="#2563EB" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-2 px-5 py-4 border-b border-line">
            <h3 className="font-display font-bold text-sm text-slate-900">Eligibility Mix</h3>
          </div>
          <div className="p-5 h-40">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" innerRadius={40} outerRadius={62} paddingAngle={3}>
                  {pieData.map((d) => <Cell key={d.name} fill={d.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="px-5 pb-4 space-y-1.5">
            {pieData.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-600"><span className="h-2 w-2 rounded-full" style={{ background: d.color }} /> {d.name}</span>
                <span className="font-mono font-bold text-slate-700">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Active courses */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between px-5 py-4 border-b border-line">
            <div className="flex items-center gap-2">
              <BookOpen size={16} className="text-accent" />
              <h3 className="font-display font-bold text-sm text-slate-900">Active Courses</h3>
            </div>
            <button className="text-xs text-accent font-medium flex items-center gap-1 hover:underline" onClick={() => s.setPage('courses')}>
              Manage <ArrowRight size={12} />
            </button>
          </div>
          <div className="divide-y divide-line">
            {data.subjects.slice(0, 6).map((sub) => {
              const fac = s.getUser(sub.facultyId)
              return (
                <div key={sub.id} className="px-5 py-3 flex items-center gap-3 hover:bg-slate-50/60 transition">
                  <span className="h-8 w-8 rounded-lg bg-brand/10 text-brand text-[10px] font-bold flex items-center justify-center font-mono shrink-0">{sub.code.split('-')[0]}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold text-slate-800 truncate">{sub.name}</p>
                    <p className="text-[10px] text-slate-400 font-mono">{sub.code} · {sub.semester} · {fac?.name ?? '—'}</p>
                  </div>
                  <Badge tone="ok">{sub.totalClasses} classes</Badge>
                  <Badge tone="neutral">U{data.units.filter((u) => u.subjectId === sub.id).length}</Badge>
                </div>
              )
            })}
          </div>
        </div>

        {/* Top faculty + notices */}
        <div className="space-y-5">
          <div className="card">
            <div className="px-5 py-4 border-b border-line">
              <h3 className="font-display font-bold text-sm text-slate-900">Faculty Load</h3>
            </div>
            <div className="p-4 space-y-3">
              {data.subjects.filter((x, i, arr) => arr.findIndex((y) => y.facultyId === x.facultyId) === i).slice(0, 5).map((sub) => {
                const fac = s.getUser(sub.facultyId)
                const count = data.subjects.filter((x) => x.facultyId === sub.facultyId).length
                if (!fac) return null
                return (
                  <div key={sub.id} className="flex items-center gap-3">
                    <Avatar name={fac.name} color={fac.avatarColor} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-slate-800 truncate">{fac.name}</p>
                      <p className="text-[10px] text-slate-400">{fac.facultyId}</p>
                    </div>
                    <Badge tone="info">{count} subj</Badge>
                  </div>
                )
              })}
            </div>
          </div>
          <AnnouncementsFeed limit={3} />
        </div>
      </div>
    </div>
  )
}
