import { CalendarDays, MapPin, FlaskConical } from 'lucide-react'
import { data, useLMS } from '../../store/useLMS'
import { DAY_NAMES } from '../../lib/utils'

const periods = [
  { n: 'I', t: '09:00 – 09:55' },
  { n: 'II', t: '10:00 – 10:55' },
  { n: 'III', t: '11:00 – 11:55' },
  { n: 'IV', t: '12:00 – 12:55' },
  { n: 'V', t: '14:00 – 14:55' },
  { n: 'VI', t: '15:00 – 15:55' },
  { n: 'VII', t: '16:00 – 16:55' },
]

export function TodayTimetable() {
  const { currentUser, getSubject } = useLMS()
  if (!currentUser) return null

  const day = new Date().getDay() === 0 ? 0 : new Date().getDay() - 1
  const slots = data.timetable.filter((s) => s.day === day)
  const isSaturday = new Date().getDay() === 6

  return (
    <div className="card">
      <div className="flex items-center justify-between px-5 py-4 border-b border-line">
        <div className="flex items-center gap-2">
          <CalendarDays size={16} className="text-brand" />
          <h3 className="font-display font-bold text-sm text-slate-900">Today's Timetable</h3>
        </div>
        <span className="text-xs font-medium text-slate-500">{DAY_NAMES[day]}</span>
      </div>
      <div className="p-4">
        {slots.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-2xl">🎉</p>
            <p className="text-sm font-medium text-slate-600 mt-2">{isSaturday ? 'Saturday — weekend!' : 'No classes today'}</p>
            <p className="text-xs text-slate-400 mt-0.5">{isSaturday ? 'Enjoy your day off.' : 'Enjoy the free period.'}</p>
          </div>
        ) : (
          <div className="space-y-1.5">
            {slots.map((s) => {
              const subject = s.subjectId ? getSubject(s.subjectId) : undefined
              const period = periods.find((p) => p.t.startsWith(s.start))
              return (
                <div key={s.id} className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5 hover:border-slate-300 transition">
                  <div className="w-9 shrink-0 text-center">
                    <p className="text-[9px] font-bold text-slate-400">{period?.t.split(' – ')[0] ?? s.start}</p>
                    <p className="text-[10px] font-bold text-brand">{period?.n ?? '—'}</p>
                  </div>
                  <div className="h-8 w-px bg-line" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold text-slate-800 truncate">{subject?.name ?? '—'}</p>
                    <p className="text-[10px] text-slate-400 font-mono truncate">
                      {subject?.code} · {s.type === 'lab' ? 'Lab' : 'Lecture'}
                    </p>
                  </div>
                  <span className={`flex items-center gap-1 text-[10px] font-medium shrink-0 ${s.type === 'lab' ? 'text-violet-600' : 'text-slate-500'}`}>
                    {s.type === 'lab' ? <FlaskConical size={11} /> : <MapPin size={11} />}
                    {s.room}
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
