import { ElementType, ReactNode, createElement, isValidElement } from 'react'
import { cn, initials } from '../../lib/utils'
import type { AssignmentStatus, AttendanceStatus } from '../../types/lms'

type IconProp = ReactNode | ElementType

// Lucide icons are forwardRef/memo components — objects with { $$typeof, render },
// not plain functions — so typeof check alone misclassifies them and React rejects
// the raw object as a child. Treat any component-like value (function or forwardRef
// /memo object) as a component to instantiate; elements and primitives pass through.
function renderIcon(icon: IconProp, size: number) {
  if (icon && typeof icon === 'object' && '$$typeof' in icon) {
    return isValidElement(icon) ? icon : createElement(icon as unknown as ElementType, { size })
  }
  if (typeof icon === 'function') return createElement(icon as ElementType, { size })
  return icon
}

// ---------------------------------------------------------------- Badge
export function Badge({ tone = 'neutral', children, className }: { tone?: 'ok' | 'warn' | 'danger' | 'info' | 'neutral' | 'brand'; children: ReactNode; className?: string }) {
  const tones: Record<string, string> = {
    ok: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    warn: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    danger: 'bg-rose-50 text-rose-700 ring-rose-600/20',
    info: 'bg-sky-50 text-sky-700 ring-sky-600/20',
    brand: 'bg-brand/10 text-brand ring-brand/20',
    neutral: 'bg-slate-100 text-slate-600 ring-slate-500/20',
  }
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset', tones[tone], className)}>
      {children}
    </span>
  )
}

export function AssignmentStatusBadge({ status }: { status: AssignmentStatus }) {
  if (status === 'graded') return <Badge tone="ok">Graded</Badge>
  if (status === 'submitted') return <Badge tone="info">Submitted</Badge>
  return <Badge tone="warn">Pending</Badge>
}

export function AttendanceStatusBadge({ status }: { status: AttendanceStatus }) {
  if (status === 'present') return <Badge tone="ok">Present</Badge>
  if (status === 'leave') return <Badge tone="warn">Leave</Badge>
  return <Badge tone="danger">Absent</Badge>
}

// ---------------------------------------------------------------- Progress
export function Progress({ value, color, className, showLabel }: { value: number; color?: string; className?: string; showLabel?: boolean }) {
  const v = Math.min(100, Math.max(0, value))
  const auto = v >= 75 ? '#10B981' : v >= 60 ? '#F59E0B' : '#EF4444'
  return (
    <div className="flex items-center gap-2">
      <div className={cn('h-1.5 w-full rounded-full bg-slate-100 overflow-hidden', className)}>
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${v}%`, background: color ?? auto }} />
      </div>
      {showLabel && <span className="text-xs font-semibold text-slate-600 tabular-nums w-10 text-right">{v.toFixed(0)}%</span>}
    </div>
  )
}

// ---------------------------------------------------------------- Avatar
export function Avatar({ name, color, size = 'md' }: { name: string; color?: string; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 'h-7 w-7 text-[10px]', md: 'h-9 w-9 text-xs', lg: 'h-12 w-12 text-sm' }
  return (
    <span
      className={cn('inline-flex items-center justify-center rounded-full font-bold text-white shrink-0', sizes[size])}
      style={{ background: color ?? '#2563EB' }}
      title={name}
    >
      {initials(name)}
    </span>
  )
}

// ---------------------------------------------------------------- EmptyState
export function EmptyState({ icon, title, message }: { icon?: IconProp; title: string; message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6 animate-fadeIn">
      {icon && <div className="h-12 w-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-3">{renderIcon(icon, 24)}</div>}
      <h4 className="text-sm font-semibold text-slate-700">{title}</h4>
      {message && <p className="text-xs text-slate-400 mt-1 max-w-sm">{message}</p>}
    </div>
  )
}

// ---------------------------------------------------------------- StatCard
export function StatCard({ label, value, sub, icon, tone = 'brand', onClick }: { label: string; value: ReactNode; sub?: ReactNode; icon?: IconProp; tone?: 'brand' | 'accent' | 'ok' | 'warn' | 'danger' | 'violet'; onClick?: () => void }) {
  const tones: Record<string, string> = {
    brand: 'bg-brand text-white',
    accent: 'bg-accent/10 text-accent',
    ok: 'bg-emerald-50 text-emerald-600',
    warn: 'bg-amber-50 text-amber-600',
    danger: 'bg-rose-50 text-rose-600',
    violet: 'bg-violet-50 text-violet-600',
  }
  return (
    <div
      onClick={onClick}
      className={cn('card p-5 flex flex-col gap-3 min-w-0', onClick && 'cursor-pointer hover:shadow-pop hover:-translate-y-0.5 transition')}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</span>
        {icon && <span className={cn('h-8 w-8 rounded-lg flex items-center justify-center', tones[tone])}>{renderIcon(icon, 16)}</span>}
      </div>
      <div>
        <div className="text-2xl font-bold font-display text-slate-900 leading-none tabular-nums">{value}</div>
        {sub && <div className="text-xs text-slate-400 mt-1.5">{sub}</div>}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------- Card header
export function CardHeader({ title, sub, action }: { title: ReactNode; sub?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-4">
      <div className="min-w-0">
        <h3 className="text-sm font-bold text-slate-800 font-display truncate">{title}</h3>
        {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
      </div>
      {action}
    </div>
  )
}
