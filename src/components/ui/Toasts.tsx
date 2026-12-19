import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react'
import { useLMS } from '../../store/useLMS'
import { cn } from '../../lib/utils'

const icons = {
  ok: CheckCircle2,
  warn: AlertTriangle,
  danger: XCircle,
  info: Info,
}
const tones = {
  ok: 'text-emerald-600',
  warn: 'text-amber-600',
  danger: 'text-rose-600',
  info: 'text-accent',
}

export function Toasts() {
  const toasts = useLMS((s) => s.toasts)
  const dismiss = useLMS((s) => s.dismissToast)
  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 w-[min(360px,calc(100vw-2rem))]">
      {toasts.map((t) => {
        const Icon = icons[t.tone]
        return (
          <div key={t.id} className="card px-4 py-3 shadow-pop flex items-start gap-3 animate-slideUp">
            <Icon size={18} className={cn('mt-0.5 shrink-0', tones[t.tone])} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-800">{t.title}</p>
              {t.message && <p className="text-xs text-slate-400 mt-0.5 truncate">{t.message}</p>}
            </div>
            <button onClick={() => dismiss(t.id)} className="text-slate-300 hover:text-slate-500 transition shrink-0" aria-label="Dismiss">
              <X size={14} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
