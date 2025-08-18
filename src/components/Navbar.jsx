import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/ExpensesContext'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const { user, setUser } = useAuth()
  const nav = useNavigate()
  const { pathname } = useLocation()

  const logout = () => {
    setUser(null)
    nav('/login')
  }

  const Tab = ({ to, children }) => (
    <Link to={to} className={`px-3 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-neutral-900 ${pathname===to?'font-semibold underline':''}`}>
      {children}
    </Link>
  )

  return (
    <header className="flex items-center justify-between gap-3 p-4 md:p-6 sticky top-0 backdrop-blur bg-white/70 dark:bg-neutral-950/70 z-10">
      <div className="flex items-center gap-3">
        <Link to="/app" className="text-lg md:text-xl font-black">💸 Expenses</Link>
        <nav className="hidden md:flex gap-1">
          <Tab to="/app">Dashboard</Tab>
          <Tab to="/summary">Summary</Tab>
        </nav>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        {user && <span className="chip">{user.name || user.email}</span>}
        <button onClick={logout} className="btn-ghost">Logout</button>
      </div>
    </header>
  )
}
