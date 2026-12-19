import { useState } from 'react'
import { Menu, Search, Bell, X } from 'lucide-react'
import { useLMS } from '../../store/useLMS'
import { Avatar, Badge } from '../ui/primitives'

const titles: Record<string, { t: string; s: string }> = {
  dashboard: { t: 'Dashboard', s: 'Overview of your academic day' },
  courses: { t: 'Courses & Study Hub', s: 'Browse subjects, units, notes and resources' },
  assignments: { t: 'Assignments', s: 'Track, submit and grade work' },
  attendance: { t: 'Attendance', s: 'Mark and monitor class presence' },
  quiz: { t: 'Quiz / Internal Tests', s: 'Timed assessments with instant scoring' },
  admin: { t: 'Admin & Analytics', s: 'Institute-wide management and insights' },
}

export function Header() {
  const { page, currentUser, role, setSidebarOpen, announcements } = useLMS()
  const [notifOpen, setNotifOpen] = useState(false)
  if (!currentUser) return null
  const meta = titles[page] ?? titles.dashboard
  const unread = announcements.filter((a) => a.approved).length

  return (
    <header className="sticky top-0 z-30 bg-surface/80 backdrop-blur-md border-b border-line">
      <div className="flex items-center gap-3 px-4 sm:px-6 h-16 relative">
        <button className="lg:hidden h-9 w-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
          <Menu size={19} />
        </button>

        <div className="min-w-0">
          <h1 className="text-[15px] sm:text-base font-bold font-display text-slate-900 truncate leading-tight">{meta.t}</h1>
          <p className="text-[11px] text-slate-400 hidden sm:block truncate">{meta.s}</p>
        </div>

        {/* Search (desktop) */}
        <div className="ml-auto hidden md:flex items-center gap-2 bg-white border border-line rounded-xl px-3 py-2 w-64 focus-within:ring-2 focus-within:ring-accent/30 focus-within:border-accent transition">
          <Search size={15} className="text-slate-400 shrink-0" />
          <input placeholder="Search subjects, roll no, notices…" className="bg-transparent text-sm outline-none w-full placeholder:text-slate-400" />
          <kbd className="kbd hidden lg:inline">⌘K</kbd>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative">
            <button
              onClick={() => setNotifOpen(!notifOpen)}
              className="relative h-9 w-9 rounded-xl bg-white border border-line flex items-center justify-center text-slate-500 hover:text-slate-700 hover:border-slate-300 transition"
              aria-label="Notifications"
            >
              <Bell size={16} />
              {unread > 0 && <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-danger text-white text-[9px] font-bold flex items-center justify-center">{unread}</span>}
            </button>

            {/* Notification Dropdown */}
            {notifOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-line rounded-2xl shadow-xl z-50 overflow-hidden animate-slideUp">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-line bg-surface/50">
                    <div className="flex items-center gap-2">
                      <Bell size={15} className="text-brand" />
                      <p className="font-display font-semibold text-xs text-slate-800">Institute Announcements</p>
                    </div>
                    <button onClick={() => setNotifOpen(false)} className="text-slate-400 hover:text-slate-600">
                      <X size={15} />
                    </button>
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-line">
                    {announcements.length === 0 ? (
                      <p className="p-4 text-center text-xs text-slate-400">No new announcements</p>
                    ) : (
                      announcements.map((ann) => (
                        <div key={ann.id} className="p-3.5 hover:bg-surface/60 transition">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-brand/10 text-brand">{ann.category}</span>
                            <span className="text-[10px] text-slate-400">{new Date(ann.postedAt).toLocaleDateString()}</span>
                          </div>
                          <p className="text-xs font-semibold text-slate-800">{ann.title}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{ann.body}</p>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="p-2.5 bg-surface/50 border-t border-line text-center">
                    <button onClick={() => setNotifOpen(false)} className="text-[11px] font-semibold text-brand hover:underline">
                      Close notifications
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="hidden sm:flex items-center gap-2.5 bg-white border border-line rounded-xl pl-2.5 pr-3 py-1.5">
            <Avatar name={currentUser.name} color={currentUser.avatarColor} size="sm" />
            <div className="leading-tight">
              <p className="text-xs font-semibold text-slate-700">{currentUser.name}</p>
              <p className="text-[10px] text-slate-400 font-mono">{currentUser.rollNo ?? currentUser.facultyId ?? 'HOD'}</p>
            </div>
            <Badge tone={role === 'admin' ? 'brand' : role === 'faculty' ? 'info' : 'neutral'} className="ml-1 capitalize">
              {role}
            </Badge>
          </div>
        </div>
      </div>
    </header>
  )
}
