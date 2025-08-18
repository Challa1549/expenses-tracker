import { useAuth } from '../context/ExpensesContext'
export function useTheme() {
  const { theme, setTheme } = useAuth()
  const toggle = () => setTheme(theme === 'dark' ? 'light' : 'dark')
  return { theme, toggle }
}
