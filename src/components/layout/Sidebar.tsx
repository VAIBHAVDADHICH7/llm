import { LayoutDashboard, BookOpen, ClipboardList, CalendarCheck, Timer, ShieldCheck, GraduationCap, X, LogOut } from 'lucide-react'
import { useLMS, Page } from '../../store/useLMS'
import { Avatar } from '../ui/primitives'
import { cn } from '../../lib/utils'

const nav: { key: Page; label: string; icon: typeof LayoutDashboard; roles: ('student' | 'faculty' | 'admin')[] }[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['student', 'faculty', 'admin'] },
  { key: 'courses', label: 'Courses & Study Hub', icon: BookOpen, roles: ['student', 'faculty'] },
  { key: 'assignments', label: 'Assignments', icon: ClipboardList, roles: ['student', 'faculty'] },
  { key: 'attendance', label: 'Attendance', icon: CalendarCheck, roles: ['student', 'faculty'] },
  { key: 'quiz', label: 'Quiz / Internal Tests', icon: Timer, roles: ['student'] },
  { key: 'admin', label: 'Admin & Analytics', icon: ShieldCheck, roles: ['admin'] },
]

export function Sidebar() {
  const { currentUser, role, page, setPage, sidebarOpen, setSidebarOpen, switchRole, logout } = useLMS()
  if (!currentUser) return null
  const items = nav.filter((n) => n.roles.includes(role))

  const sidebarContent = (
    <>
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 pt-6 pb-5 shrink-0">
        <div className="h-10 w-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shadow-inner">
          <GraduationCap size={20} className="text-white" />
        </div>
        <div className="min-w-0">
          <p className="font-display font-extrabold text-white leading-tight text-sm tracking-tight">SBNITM</p>
          <p className="text-[10px] text-white/50 font-medium tracking-wide uppercase">Learning Portal</p>
        </div>
        <button className="ml-auto lg:hidden text-white/60 hover:text-white" onClick={() => setSidebarOpen(false)} aria-label="Close menu">
          <X size={18} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto py-2">
        {items.map((n) => {
          const active = page === n.key
          const Icon = n.icon
          return (
            <button
              key={n.key}
              onClick={() => {
                setPage(n.key)
                setSidebarOpen(false)
              }}
              className={cn(
                'w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition text-left',
                active ? 'bg-white/15 text-white shadow-sm' : 'text-white/70 hover:bg-white/8 hover:text-white',
              )}
            >
              <Icon size={17} className={cn(active ? 'text-white' : 'text-white/50')} />
              {n.label}
            </button>
          )
        })}
      </nav>

      {/* Bottom container anchored to end of sidebar view space */}
      <div className="shrink-0 mt-auto">
        {/* Demo role switcher */}
        <div className="mx-3 mb-3 p-3 rounded-xl bg-white/8 border border-white/10">
          <p className="text-[10px] uppercase tracking-wider text-white/45 font-bold mb-2">Demo role switcher</p>
          <div className="grid grid-cols-3 gap-1">
            {(['student', 'faculty', 'admin'] as const).map((r) => (
              <button
                key={r}
                onClick={() => switchRole(r)}
                className={cn(
                  'px-2 py-1.5 rounded-lg text-[11px] font-semibold transition capitalize',
                  role === r ? 'bg-white text-brand shadow-sm' : 'text-white/65 hover:bg-white/10',
                )}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* User */}
        <div className="mx-3 mb-4 p-3 rounded-xl bg-white/8 border border-white/10 flex items-center gap-2.5">
          <Avatar name={currentUser.name} color={currentUser.avatarColor} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-white truncate">{currentUser.name}</p>
            <p className="text-[10px] text-white/50 font-mono truncate">
              {currentUser.rollNo ?? currentUser.facultyId ?? 'admin'} · {role}
            </p>
          </div>
          <button onClick={logout} className="text-white/50 hover:text-white transition shrink-0" title="Sign out" aria-label="Sign out">
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </>
  )

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && <div className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden animate-fadeIn" onClick={() => setSidebarOpen(false)} />}

      {/* Mobile drawer */}
      <aside
        className={cn(
          'fixed z-50 inset-y-0 left-0 w-[264px] bg-brand text-white flex flex-col transition-transform duration-300 lg:hidden shadow-2xl',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        {sidebarContent}
      </aside>

      {/* Desktop sticky sidebar */}
      <aside className="hidden lg:flex flex-col w-[264px] bg-brand text-white shrink-0 h-screen sticky top-0">
        {sidebarContent}
      </aside>
    </>
  )
}
