import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Timer, Play, ChevronRight, CheckCircle2, XCircle, Award, FileQuestion,
  AlertTriangle, ListChecks, Trophy, RotateCcw, CircleDot,
} from 'lucide-react'
import { useLMS } from '../store/useLMS'
import { Badge, EmptyState, Progress, Avatar } from '../components/ui/primitives'
import { cn, formatDate, formatMins, timeAgo } from '../lib/utils'
import type { Quiz } from '../types/lms'

export function QuizPage() {
  const s = useLMS()
  const user = s.currentUser
  if (!user) return null
  if (user.role === 'faculty') return <FacultyQuizzes />
  return <StudentQuizzes />
}

// ================================================================ STUDENT
function StudentQuizzes() {
  const s = useLMS()
  const subjects = s.getStudentSubjects()
  const [active, setActive] = useState<Quiz | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  // Build the quiz list across subjects
  const quizzes = useMemo(() => {
    const list: { quiz: Quiz; subjectName: string; subjectCode: string }[] = []
    for (const sub of subjects) {
      for (const q of s.getQuizzes(sub.id)) list.push({ quiz: q, subjectName: sub.name, subjectCode: sub.code })
    }
    return list
  }, [subjects, s])

  const attemptsFor = (qid: string) => s.attempts.filter((a) => a.quizId === qid && a.studentId === s.currentUser?.id)
  const bestFor = (qid: string) => {
    const a = attemptsFor(qid)
    if (!a.length) return null
    return a.reduce((m, x) => (x.score > m.score ? x : m), a[0])
  }

  if (active) {
    return <QuizRunner quiz={active} onExit={() => { setActive(null); setSelectedId(null) }} />
  }

  return (
    <div className="animate-fadeIn space-y-5">
      <div>
        <h2 className="font-display text-xl font-bold text-slate-900">Quizzes & Internal Tests</h2>
        <p className="text-xs text-slate-400 mt-0.5">Timed assessments mapped to your RTU syllabus units.</p>
      </div>

      {quizzes.length === 0 ? (
        <div className="card"><EmptyState icon={FileQuestion} title="No quizzes yet" message="Your faculty hasn't published any quizzes for this semester." /></div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {quizzes.map(({ quiz, subjectName, subjectCode }) => {
            const best = bestFor(quiz.id)
            const now = Date.now()
            const open = new Date(quiz.openFrom).getTime() <= now
            const closed = new Date(quiz.openUntil).getTime() < now
            const selected = selectedId === quiz.id
            return (
              <div key={quiz.id} className={cn('card p-5 flex flex-col transition', selected && 'ring-2 ring-accent/30')}>
                <div className="flex items-start gap-3">
                  <span className="h-11 w-11 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0"><FileQuestion size={19} /></span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-bold text-slate-900 leading-snug">{quiz.title}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{subjectName} · <span className="font-mono">{subjectCode}</span></p>
                  </div>
                  {best && <Badge tone="ok"><Trophy size={11} /> {best.score}/{best.total}</Badge>}
                </div>

                <div className="flex items-center gap-3 mt-4 text-[11px] text-slate-500">
                  <span className="flex items-center gap-1"><Timer size={12} className="text-slate-400" /> {quiz.durationMinutes} min</span>
                  <span className="flex items-center gap-1"><ListChecks size={12} className="text-slate-400" /> {quiz.questions.length} Qs</span>
                  <span className="flex items-center gap-1"><Award size={12} className="text-slate-400" /> {quiz.totalMarks} marks</span>
                </div>

                <div className="mt-3">
                  <p className="text-[10px] text-slate-400">
                    {open && !closed ? <>Open until {formatDate(quiz.openUntil)}</> : closed ? <span className="text-danger">Closed {formatDate(quiz.openUntil)}</span> : <>Opens {formatDate(quiz.openFrom)}</>}
                  </p>
                </div>

                {attemptsFor(quiz.id).length > 0 && (
                  <div className="mt-3 pt-3 border-t border-line">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400 mb-1.5">Attempts</p>
                    <div className="flex flex-col gap-1">
                      {attemptsFor(quiz.id).slice(-3).reverse().map((a) => (
                        <div key={a.id} className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-500">{timeAgo(a.submittedAt)} · {formatMins(a.timeTakenSec)}</span>
                          <span className={cn('font-bold font-mono', a.score / a.total >= 0.75 ? 'text-ok' : a.score / a.total >= 0.5 ? 'text-warn' : 'text-danger')}>{a.score}/{a.total}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  className={cn('btn mt-4 w-full', open && !closed ? 'btn-accent' : 'btn-outline')}
                  disabled={!open || closed}
                  onClick={() => { setSelectedId(quiz.id); setActive(quiz) }}
                >
                  {closed ? 'Closed' : !open ? 'Not open yet' : best ? <><RotateCcw size={14} /> Retake quiz</> : <><Play size={14} /> Start quiz</>}
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

// ================================================================ QUIZ RUNNER
function QuizRunner({ quiz, onExit }: { quiz: Quiz; onExit: () => void }) {
  const s = useLMS()
  const total = quiz.questions.length
  const durationSec = quiz.durationMinutes * 60
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState<number[]>(() => new Array(total).fill(-1))
  const [remaining, setRemaining] = useState(durationSec)
  const [submitted, setSubmitted] = useState(false)
  const submittedRef = useRef(false)

  const score = useMemo(() => quiz.questions.reduce((acc, q, i) => acc + (answers[i] === q.correctIndex ? 1 : 0), 0), [answers, quiz])
  const answeredCount = answers.filter((a) => a !== -1).length

  const finish = useCallback(() => {
    if (submittedRef.current) return
    submittedRef.current = true
    const timeTaken = durationSec - remaining
    s.recordAttempt(quiz.id, answers, Math.max(1, timeTaken))
    setSubmitted(true)
  }, [quiz.id, answers, durationSec, remaining, s])

  // Countdown
  useEffect(() => {
    if (submitted) return
    if (remaining <= 0) { finish(); return }
    const t = setTimeout(() => setRemaining((r) => r - 1), 1000)
    return () => clearTimeout(t)
  }, [remaining, submitted, finish])

  const select = (qi: number, oi: number) => setAnswers((a) => a.map((x, i) => (i === qi ? oi : x)))

  if (submitted) {
    return <ResultView quiz={quiz} answers={answers} score={score} onRetake={onExit} onDone={onExit} />
  }

  const q = quiz.questions[idx]
  const mins = Math.floor(remaining / 60)
  const secs = remaining % 60
  const low = remaining <= 30

  return (
    <div className="animate-fadeIn space-y-5">
      {/* Header */}
      <div className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-[13px] font-bold text-slate-900 truncate">{quiz.title}</p>
          <p className="text-[10px] text-slate-400 mt-0.5">Question {idx + 1} of {total} · {answeredCount} answered</p>
        </div>
        <div className={cn('flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-lg font-bold', low ? 'bg-danger/10 text-danger animate-pulse' : 'bg-brand/5 text-brand')}>
          <Timer size={17} />
          {mins}:{secs.toString().padStart(2, '0')}
        </div>
        <button className="btn btn-primary text-xs py-2.5" onClick={finish} disabled={answeredCount === 0}>
          Submit test
        </button>
      </div>

      <div className="grid lg:grid-cols-[1fr_240px] gap-5">
        {/* Question */}
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-4">
            <Badge tone="brand">Unit {q.unitNumber}</Badge>
            <span className="text-[11px] text-slate-400 font-mono">Q{idx + 1}</span>
          </div>
          <h3 className="font-display text-lg font-bold text-slate-900 leading-snug mb-5">{q.text}</h3>
          <div className="space-y-2.5">
            {q.options.map((opt, oi) => {
              const chosen = answers[idx] === oi
              return (
                <button
                  key={oi}
                  onClick={() => select(idx, oi)}
                  className={cn('w-full text-left px-4 py-3 rounded-xl border text-[13px] font-medium transition flex items-center gap-3',
                    chosen ? 'border-accent bg-accent/5 text-brand shadow-sm' : 'border-line bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50')}
                >
                  <span className={cn('h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 border',
                    chosen ? 'bg-accent border-accent text-white' : 'border-slate-300 text-slate-400')}>
                    {String.fromCharCode(65 + oi)}
                  </span>
                  {opt}
                </button>
              )
            })}
          </div>
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-line">
            <button className="btn btn-outline text-xs py-2" disabled={idx === 0} onClick={() => setIdx((i) => i - 1)}>Previous</button>
            {idx < total - 1 ? (
              <button className="btn btn-accent text-xs py-2" onClick={() => setIdx((i) => i + 1)}>Next <ChevronRight size={13} /></button>
            ) : (
              <button className="btn btn-primary text-xs py-2" onClick={finish}><CheckCircle2 size={13} /> Finish & submit</button>
            )}
          </div>
        </div>

        {/* Palette */}
        <div className="card p-4 h-fit">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-3">Question navigator</p>
          <div className="grid grid-cols-5 gap-2">
            {quiz.questions.map((_, i) => {
              const isCurrent = i === idx
              const answered = answers[i] !== -1
              return (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className={cn('h-9 w-9 rounded-lg text-[11px] font-bold flex items-center justify-center transition border',
                    isCurrent ? 'bg-brand text-white border-brand shadow-sm'
                      : answered ? 'bg-ok/10 text-ok border-ok/30 hover:bg-ok/20'
                        : 'bg-white text-slate-400 border-line hover:border-slate-300')}
                >
                  {i + 1}
                </button>
              )
            })}
          </div>
          <div className="flex flex-col gap-1.5 mt-4 text-[10px] text-slate-400">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded bg-brand inline-block" /> Current</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded bg-ok/40 inline-block" /> Answered</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded border border-line bg-white inline-block" /> Unanswered</span>
          </div>
          <div className="mt-4 pt-3 border-t border-line">
            <Progress value={(answeredCount / total) * 100} showLabel={false} />
            <p className="text-[10px] text-slate-400 mt-1.5">{answeredCount}/{total} answered</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// ================================================================ RESULT
function ResultView({ quiz, answers, score, onRetake, onDone }: { quiz: Quiz; answers: number[]; score: number; onRetake: () => void; onDone: () => void }) {
  const total = quiz.questions.length
  const pctScore = Math.round((score / total) * 100)
  const verdict = pctScore >= 75 ? { tone: 'ok' as const, label: 'Excellent — exam ready!' }
    : pctScore >= 50 ? { tone: 'warn' as const, label: 'Good, keep practising' }
      : { tone: 'danger' as const, label: 'Needs revision' }

  return (
    <div className="animate-popIn card p-8 max-w-2xl mx-auto text-center">
      <span className={cn('h-16 w-16 rounded-2xl flex items-center justify-center mx-auto mb-4',
        verdict.tone === 'ok' ? 'bg-ok/10 text-ok' : verdict.tone === 'warn' ? 'bg-warn/10 text-warn' : 'bg-danger/10 text-danger')}>
        <Trophy size={30} />
      </span>
      <h2 className="font-display text-2xl font-bold text-slate-900">Test submitted!</h2>
      <p className="text-xs text-slate-400 mt-1">{quiz.title}</p>

      <div className="flex items-end justify-center gap-2 my-6">
        <span className={cn('text-5xl font-bold font-mono', verdict.tone === 'ok' ? 'text-ok' : verdict.tone === 'warn' ? 'text-warn' : 'text-danger')}>{score}</span>
        <span className="text-xl font-bold font-mono text-slate-300 mb-1.5">/ {total}</span>
      </div>
      <Badge tone={verdict.tone} className="mb-6">{verdict.label}</Badge>

      {/* Per-question review */}
      <div className="text-left space-y-2 my-6 max-h-64 overflow-y-auto pr-1">
        {quiz.questions.map((q, i) => {
          const chosen = answers[i]
          const correct = chosen === q.correctIndex
          return (
            <div key={q.id} className={cn('rounded-xl border p-3 flex gap-3', correct ? 'border-ok/30 bg-ok/5' : 'border-danger/30 bg-danger/5')}>
              <span className={cn('h-6 w-6 rounded-full flex items-center justify-center shrink-0', correct ? 'bg-ok text-white' : 'bg-danger text-white')}>
                {correct ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
              </span>
              <div className="min-w-0">
                <p className="text-[12px] font-semibold text-slate-800 leading-snug">Q{i + 1}. {q.text}</p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Your answer: <span className={cn('font-medium', correct ? 'text-ok' : 'text-danger')}>{chosen === -1 ? 'Skipped' : q.options[chosen]}</span>
                  {!correct && <span className="text-slate-400"> · Correct: <span className="text-ok">{q.options[q.correctIndex]}</span></span>}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex items-center justify-center gap-3">
        <button className="btn btn-outline" onClick={onRetake}><RotateCcw size={14} /> Back to tests</button>
        <button className="btn btn-primary" onClick={onDone}>Done</button>
      </div>
    </div>
  )
}

// ================================================================ FACULTY
function FacultyQuizzes() {
  const s = useLMS()
  const mySubjects = s.getFacultySubjects()
  const [selectedId, setSelectedId] = useState(mySubjects[0]?.id ?? '')
  const selected = s.getSubject(selectedId)
  const quizzes = selected ? s.getQuizzes(selected.id) : []

  return (
    <div className="animate-fadeIn space-y-5">
      <div>
        <h2 className="font-display text-xl font-bold text-slate-900">Quizzes & Internal Tests</h2>
        <p className="text-xs text-slate-400 mt-0.5">Overview of tests you've published.</p>
      </div>

      {mySubjects.length === 0 ? (
        <div className="card"><EmptyState icon={FileQuestion} title="No subjects" message="You don't teach any subjects this semester." /></div>
      ) : (
        <>
          <div>
            <label className="label">Subject</label>
            <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)} className="input max-w-md">
              {mySubjects.map((sub) => <option key={sub.id} value={sub.id}>{sub.name} ({sub.code})</option>)}
            </select>
          </div>

          {quizzes.length === 0 ? (
            <div className="card"><EmptyState icon={FileQuestion} title="No quizzes for this subject" message="Publish a quiz from the subject detail page." /></div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {quizzes.map((q) => {
                const attempts = s.attempts.filter((a) => a.quizId === q.id)
                const avg = attempts.length ? Math.round(attempts.reduce((a, x) => a + x.score / x.total, 0) / attempts.length * 100) : 0
                const now = Date.now()
                const closed = new Date(q.openUntil).getTime() < now
                return (
                  <div key={q.id} className="card p-5">
                    <div className="flex items-start gap-3">
                      <span className="h-10 w-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0"><FileQuestion size={17} /></span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-bold text-slate-900 leading-snug">{q.title}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{q.questions.length} Qs · {q.durationMinutes} min · {q.totalMarks} marks</p>
                      </div>
                      <Badge tone={closed ? 'neutral' : 'ok'}>{closed ? 'Closed' : 'Open'}</Badge>
                    </div>
                    <div className="flex items-center justify-between mt-4 text-[11px] text-slate-500">
                      <span className="flex items-center gap-1"><CircleDot size={12} className="text-slate-400" /> {attempts.length} attempts</span>
                      {attempts.length > 0 && <span className="font-mono font-bold text-slate-700">Avg {avg}%</span>}
                    </div>
                    {attempts.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-line space-y-1.5 max-h-36 overflow-y-auto">
                        {attempts.slice(-5).reverse().map((a) => {
                          const st = s.getUser(a.studentId)
                          return (
                            <div key={a.id} className="flex items-center gap-2 text-[11px]">
                              <Avatar name={st?.name ?? '?'} color={st?.avatarColor} size="sm" />
                              <span className="text-slate-600 flex-1 truncate">{st?.name}</span>
                              <span className="text-slate-400">{formatMins(a.timeTakenSec)}</span>
                              <span className={cn('font-mono font-bold', a.score / a.total >= 0.75 ? 'text-ok' : 'text-warn')}>{a.score}/{a.total}</span>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </>
      )}
    </div>
  )
}
