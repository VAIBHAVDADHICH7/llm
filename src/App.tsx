import { useLMS } from './store/useLMS'
import { Sidebar } from './components/layout/Sidebar'
import { Header } from './components/layout/Header'
import { Toasts } from './components/ui/Toasts'
import { LoginPage } from './pages/LoginPage'
import { DashboardPage } from './pages/DashboardPage'
import { CoursesPage } from './pages/CoursesPage'
import { AssignmentsPage } from './pages/AssignmentsPage'
import { AttendancePage } from './pages/AttendancePage'
import { QuizPage } from './pages/QuizPage'
import { AdminPage } from './pages/AdminPage'

export default function App() {
  const { currentUser, page } = useLMS()

  if (!currentUser) {
    return (
      <>
        <LoginPage />
        <Toasts />
      </>
    )
  }

  return (
    <div className="min-h-screen bg-surface text-slate-800 lg:flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen min-w-0">
        <Header />
        <main className="flex-1 px-4 sm:px-6 py-6 max-w-[1400px] w-full mx-auto animate-fadeIn">
          {page === 'dashboard' && <DashboardPage />}
          {page === 'courses' && <CoursesPage />}
          {page === 'assignments' && <AssignmentsPage />}
          {page === 'attendance' && <AttendancePage />}
          {page === 'quiz' && <QuizPage />}
          {page === 'admin' && <AdminPage />}
        </main>
      </div>
      <Toasts />
    </div>
  )
}
