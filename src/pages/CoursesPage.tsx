import { useMemo, useState } from 'react'
import { BookOpen, Search, GraduationCap, Layers, FileText, Users } from 'lucide-react'
import { useLMS, data } from '../store/useLMS'
import { Badge, EmptyState } from '../components/ui/primitives'
import { SubjectDetail } from '../components/courses/SubjectDetail'
import { branchLabel, semLabel } from '../lib/utils'
import type { BranchCode, Subject } from '../types/lms'

const BRANCHES: BranchCode[] = ['CSE', 'AIDS', 'CIVIL', 'MECH', 'EE', 'ECE']

export function CoursesPage() {
  const s = useLMS()
  const user = s.currentUser
  const selected = s.selectedSubjectId ? s.getSubject(s.selectedSubjectId) : undefined

  // Default filters follow the current user's own branch/semester (admin/faculty see all)
  const [branch, setBranch] = useState<BranchCode | 'ALL'>('ALL')
  const [sem, setSem] = useState<number | 'ALL'>('ALL')
  const [query, setQuery] = useState('')

  const catalog = useMemo(() => {
    let list = data.subjects
    if (user?.role === 'student' && user.branch) {
      // Students only browse their own branch/semester; honor filters within that
      list = list.filter((sub) => sub.branch === user.branch && sub.semester === user.semester)
    }
    if (branch !== 'ALL') list = list.filter((sub) => sub.branch === branch)
    if (sem !== 'ALL') list = list.filter((sub) => sub.semester === sem)
    if (query.trim()) {
      const q = query.trim().toLowerCase()
      list = list.filter((sub) => sub.name.toLowerCase().includes(q) || sub.code.toLowerCase().includes(q) || sub.shortName.toLowerCase().includes(q))
    }
    return list
  }, [data.subjects, user, branch, sem, query])

  if (selected) {
    return <SubjectDetail subject={selected} />
  }

  const subjectCount = (b: BranchCode, semN: number) => data.subjects.filter((x) => x.branch === b && x.semester === semN).length

  return (
    <div className="animate-fadeIn space-y-5">
      {/* Header */}
      <div>
        <h2 className="font-display text-xl font-bold text-slate-900">Course Hub</h2>
        <p className="text-xs text-slate-400 mt-0.5">Browse subjects, syllabus, notes and assignments across RTU branches.</p>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-col lg:flex-row gap-3 lg:items-center">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search subjects or codes…"
            className="input pl-9"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <select value={branch} onChange={(e) => setBranch(e.target.value as BranchCode | 'ALL')} className="input w-auto" aria-label="Filter branch">
            <option value="ALL">All branches</option>
            {BRANCHES.map((b) => (
              <option key={b} value={b}>{branchLabel(b)}</option>
            ))}
          </select>
          <select value={sem} onChange={(e) => setSem(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))} className="input w-auto" aria-label="Filter semester">
            <option value="ALL">All semesters</option>
            {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{semLabel(n)}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      {catalog.length === 0 ? (
        <div className="card"><EmptyState icon={BookOpen} title="No subjects found" message="Try changing the branch or semester filter." /></div>
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {catalog.map((sub) => (
            <SubjectCard key={sub.id} subject={sub} unitsCount={s.getUnits(sub.id).length} notesCount={s.getNotes(sub.id).length} assignmentsCount={s.getAssignments(sub.id).length} onClick={() => s.setSelectedSubject(sub.id)} />
          ))}
        </div>
      )}

      {/* Branch/semester matrix quick nav for admin/faculty */}
      {(user?.role === 'admin' || user?.role === 'faculty') && (
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap size={16} className="text-accent" />
            <h3 className="font-display font-bold text-sm text-slate-900">Browse by branch · semester</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
            {BRANCHES.map((b) => (
              <div key={b} className="rounded-xl border border-line p-3">
                <p className="text-xs font-bold text-slate-800 mb-2">{branchLabel(b)}</p>
                <div className="flex flex-wrap gap-1.5">
                  {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => {
                    const count = subjectCount(b, n)
                    return (
                      <button
                        key={n}
                        onClick={() => { setBranch(b); setSem(n) }}
                        className={`h-7 w-7 rounded-lg text-[10px] font-semibold transition ${count > 0 ? 'bg-brand/10 text-brand hover:bg-brand hover:text-white' : 'bg-slate-50 text-slate-300 cursor-default'}`}
                        title={`${branchLabel(b)} Sem ${n} — ${count} subject${count !== 1 ? 's' : ''}`}
                      >
                        {n}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function SubjectCard({ subject, unitsCount, notesCount, assignmentsCount, onClick }: { subject: Subject; unitsCount: number; notesCount: number; assignmentsCount: number; onClick: () => void }) {
  const s = useLMS()
  const faculty = s.getUser(subject.facultyId)
  return (
    <button
      onClick={onClick}
      className="card p-5 text-left flex flex-col gap-4 hover:border-slate-300 hover:shadow-pop hover:-translate-y-0.5 transition group animate-slideUp"
    >
      <div className="flex items-start gap-3">
        <span className={`h-11 w-11 rounded-xl flex items-center justify-center text-sm font-bold text-white shrink-0 ${subject.color}`}>
          {subject.shortName.slice(0, 2).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display font-bold text-sm text-slate-900 truncate group-hover:text-brand transition">{subject.name}</p>
          <p className="text-[11px] text-slate-400 font-mono mt-0.5">{subject.code}</p>
        </div>
        <Badge tone="neutral">{subject.credits} cr</Badge>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <Badge tone="brand">{branchLabel(subject.branch)}</Badge>
        <Badge tone="info">{semLabel(subject.semester)}</Badge>
        {faculty && <span className="text-[10px] text-slate-400 ml-auto truncate max-w-[9rem]">{faculty.name}</span>}
      </div>

      <div className="pt-3 border-t border-line flex items-center gap-4 text-[10px] text-slate-400">
        <span className="flex items-center gap-1"><Layers size={11} /> {unitsCount} units</span>
        <span className="flex items-center gap-1"><FileText size={11} /> {notesCount} notes</span>
        <span className="flex items-center gap-1"><Users size={11} /> {assignmentsCount} tasks</span>
        <span className="ml-auto text-accent font-semibold group-hover:translate-x-0.5 transition">Open →</span>
      </div>
    </button>
  )
}
