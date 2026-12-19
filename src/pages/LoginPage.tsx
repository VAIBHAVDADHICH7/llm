import { useState } from 'react'
import { GraduationCap, User, Users, ShieldCheck, ArrowRight, CheckCircle2, BookOpen, Award, CalendarDays, Eye, EyeOff } from 'lucide-react'
import { useLMS } from '../store/useLMS'
import type { Role } from '../types/lms'

const roleCards: { role: Role; label: string; desc: string; icon: typeof User; tone: string }[] = [
  { role: 'student', label: 'Student', desc: 'Courses, attendance & tests', icon: User, tone: 'bg-accent/10 text-accent' },
  { role: 'faculty', label: 'Faculty', desc: 'Teach, grade & mark roster', icon: Users, tone: 'bg-brand/10 text-brand' },
  { role: 'admin', label: 'Admin / HOD', desc: 'Institute-wide analytics', icon: ShieldCheck, tone: 'bg-violet-500/10 text-violet-600' },
]

const highlights = [
  { icon: BookOpen, text: 'RTU unit-wise study hub' },
  { icon: Award, text: '75% attendance intelligence' },
  { icon: CalendarDays, text: 'Live timetable & notices' },
]

export function LoginPage() {
  const { login, toast } = useLMS()
  const [email, setEmail] = useState('23SCSE05@learning.sbnitm.ac.in')
  const [password, setPassword] = useState('demo1234')
  const [showPassword, setShowPassword] = useState(false)

  const demo = (role: Role) => {
    const id = role === 'student' ? 'u_s1' : role === 'faculty' ? 'u_f1' : 'u_a1'
    login(id)
    toast({ title: 'Signed in', message: `${role === 'student' ? 'Aarav Sharma (23SCSE05)' : role === 'faculty' ? 'Prof. Anil Verma' : 'Dr. Rajesh Choudhary'}`, tone: 'ok' })
  }

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.includes('faculty') || email.includes('FAC')) {
      demo('faculty')
    } else if (email.includes('hod') || email.includes('admin')) {
      demo('admin')
    } else {
      demo('student')
    }
  }

  const handleForgotPassword = () => {
    toast({ title: 'Password Reset', message: 'Reset instructions sent to your institute email.', tone: 'info' })
  }

  return (
    <div className="min-h-screen flex bg-surface">
      {/* Left brand panel */}
      <div className="hidden lg:flex w-[46%] flex-col justify-between bg-brand relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, #fff 1px, transparent 1px)', backgroundSize: '26px 26px' }} />
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-accent/30 blur-3xl" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black/30 to-transparent" />

        <div className="relative p-10 flex items-center gap-3 text-white">
          <div className="h-10 w-10 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center">
            <GraduationCap size={22} />
          </div>
          <div>
            <p className="font-display font-bold text-lg leading-tight">SBNITM</p>
            <p className="text-xs text-white/70">Learning Portal · Jaipur</p>
          </div>
        </div>

        <div className="relative p-10 text-white">
          <h2 className="font-display text-3xl xl:text-4xl font-bold leading-tight max-w-md">
            Everything your institute, on one fast portal.
          </h2>
          <p className="mt-3 text-white/70 text-sm max-w-sm">
            Aligned to Rajasthan Technical University academic workflows — from unit-wise study material to internal tests.
          </p>
          <div className="mt-8 space-y-3">
            {highlights.map((h) => (
              <div key={h.text} className="flex items-center gap-3 text-sm text-white/85">
                <span className="h-8 w-8 rounded-lg bg-white/10 flex items-center justify-center"><h.icon size={16} /></span>
                {h.text}
              </div>
            ))}
          </div>
        </div>

        <div className="relative p-10 text-white/50 text-xs">
          © 2026 Shri Bhawani Niketan Institute of Technology &amp; Management
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md animate-slideUp">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="h-10 w-10 rounded-xl bg-brand text-white flex items-center justify-center"><GraduationCap size={22} /></div>
            <div>
              <p className="font-display font-bold text-lg text-slate-900 leading-tight">SBNITM</p>
              <p className="text-xs text-slate-400">Learning Portal · Jaipur</p>
            </div>
          </div>

          <h1 className="font-display text-2xl font-bold text-slate-900">Welcome back</h1>
          <p className="text-sm text-slate-500 mt-1">Sign in to your institute portal to continue.</p>

          {/* Form */}
          <form onSubmit={handleSignIn} className="mt-6 space-y-4">
            <div>
              <label className="label">Institute email or roll number</label>
              <input
                className="input"
                placeholder="23SCSE05@learning.sbnitm.ac.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="label mb-0">Password</label>
                <button type="button" onClick={handleForgotPassword} className="text-xs font-medium text-brand hover:underline">
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="input pr-10"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button type="submit" className="btn btn-primary w-full justify-center">
              Sign in
              <ArrowRight size={15} />
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="h-px flex-1 bg-line" />
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">or</span>
            <div className="h-px flex-1 bg-line" />
          </div>

          {/* One-click demo */}
          <div className="bg-white border border-line rounded-2xl p-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-ok" />
              <p className="text-xs font-semibold text-slate-700">One-Click Demo Access</p>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">Preview any role instantly — no credentials needed.</p>
            <div className="grid grid-cols-3 gap-2 mt-3">
              {roleCards.map((r) => (
                <button key={r.role} onClick={() => demo(r.role)} className="btn btn-outline justify-center text-xs py-2">
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

