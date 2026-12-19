import { Megaphone, Clock, Pin } from 'lucide-react'
import { useLMS } from '../../store/useLMS'
import { Badge } from '../ui/primitives'
import { timeAgo, initials } from '../../lib/utils'

const catTone: Record<string, 'brand' | 'warn' | 'danger' | 'ok' | 'info' | 'neutral'> = {
  exam: 'danger',
  academic: 'brand',
  event: 'info',
  general: 'neutral',
}

export function AnnouncementsFeed({ limit = 4 }: { limit?: number }) {
  const { announcements, currentUser, role } = useLMS()
  if (!currentUser) return null

  const visible = announcements
    .filter((a) => a.approved)
    .filter((a) => {
      if (role === 'admin') return true
      if (a.target === 'all') return true
      if (a.target === 'branch' && a.branch === currentUser.branch) return true
      return false
    })
    .slice(0, limit)

  if (visible.length === 0) return null

  return (
    <div className="card">
      <div className="flex items-center justify-between px-5 py-4 border-b border-line">
        <div className="flex items-center gap-2">
          <Megaphone size={16} className="text-brand" />
          <h3 className="font-display font-bold text-sm text-slate-900">Announcements</h3>
        </div>
        <Badge tone="neutral">{visible.length}</Badge>
      </div>
      <div className="divide-y divide-line">
        {visible.map((a) => (
          <div key={a.id} className="px-5 py-3.5 hover:bg-slate-50/60 transition">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 h-7 w-7 rounded-lg bg-brand/10 text-brand text-[10px] font-bold flex items-center justify-center shrink-0">
                {initials(a.postedBy)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {a.pinned && <Pin size={11} className="text-warn" />}
                  <p className="text-[13px] font-semibold text-slate-800 leading-snug">{a.title}</p>
                  <Badge tone={catTone[a.category] ?? 'neutral'} className="capitalize">{a.category}</Badge>
                </div>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed line-clamp-2">{a.body}</p>
                <p className="text-[10px] text-slate-400 mt-1.5 flex items-center gap-1">
                  <Clock size={10} /> {a.postedBy} · {timeAgo(a.postedAt)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
