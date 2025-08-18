import { useTheme } from '../hooks/useTheme'
export default function ThemeToggle(){
  const { theme, toggle } = useTheme()
  return <button aria-label="Toggle theme" onClick={toggle} className="btn-ghost">{theme==='dark'?'🌙':'☀️'}</button>
}
