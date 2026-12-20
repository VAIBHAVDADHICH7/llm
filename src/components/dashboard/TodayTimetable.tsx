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

  const now = new Date()
  const currentDay = now.getDay()
  const day = currentDay === 0 ? 0 : currentDay - 1
  const isSaturday = currentDay === 6
  const isSunday = currentDay === 0
  const slots = data.timetable.filter((s) => s.day === (isSunday ? 0 : day))

  const currentHour = now.getHours() + now.getMinutes() / 60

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

              // Parse start/end time e.g. "09:00" -> 9.0
              const [startH, startM] = s.start.split(':').map(Number)
              const [endH, endM] = s.end.split(':').map(Number)
              const startTime = startH + startM / 60
              const endTime = endH + endM / 60

              const isOngoing = currentHour >= startTime && currentHour <= endTime
              const isCompleted = currentHour > endTime
              const isUpcoming = currentHour < startTime

              return (
                <div key={s.id} className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 transition ${isOngoing ? 'border-brand/50 bg-brand/5 shadow-sm' : isCompleted ? 'border-slate-200 bg-slate-50/50' : 'border-line hover:border-slate-300'}`}>
                  <div className="w-9 shrink-0 text-center">
                    <p className="text-[9px] font-bold text-slate-400">{period?.t.split(' – ')[0] ?? s.start}</p>
                    <p className="text-[10px] font-bold text-brand">{period?.n ?? '—'}</p>
                  </div>
                  <div className="h-8 w-px bg-line" />
                  <div className="min-w-0 flex-1">
                    <p className={`text-[13px] font-semibold truncate ${isCompleted ? 'text-slate-500' : 'text-slate-800'}`}>{subject?.name ?? '—'}</p>
                    <p className="text-[10px] text-slate-400 font-mono truncate">
                      {subject?.code} · {s.type === 'lab' ? 'Lab' : 'Lecture'} · {s.room}
                    </p>
                  </div>
                  <span className={`flex items-center gap-1 text-[10px] font-medium shrink-0 px-2 py-0.5 rounded-full ${
                    isOngoing ? 'bg-brand/10 text-brand font-bold animate-pulse' :
                    isCompleted ? 'bg-slate-100 text-slate-500' :
                    'bg-emerald-50 text-emerald-600'
                  }`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${
                      isOngoing ? 'bg-brand' :
                      isCompleted ? 'bg-slate-400' :
                      'bg-emerald-500'
                    }`} />
                    {isOngoing ? 'Ongoing' : isCompleted ? 'Completed' : 'Upcoming'}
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
