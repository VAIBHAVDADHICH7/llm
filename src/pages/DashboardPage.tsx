import { useLMS } from '../store/useLMS'
import { StudentDashboard } from '../components/dashboard/StudentDashboard'
import { FacultyDashboard } from '../components/dashboard/FacultyDashboard'
import { AdminDashboard } from '../components/dashboard/AdminDashboard'

export function DashboardPage() {
  const { role } = useLMS()
  if (role === 'student') return <StudentDashboard />
  if (role === 'faculty') return <FacultyDashboard />
  return <AdminDashboard />
}
