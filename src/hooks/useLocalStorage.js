import { useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const readValue = () => {
    try {
      const item = key ? localStorage.getItem(key) : null
      return item ? JSON.parse(item) : initialValue
    } catch { return initialValue }
  }
  const [storedValue, setStoredValue] = useState(readValue)

  useEffect(() => {
    if (!key) return
    try {
      localStorage.setItem(key, JSON.stringify(storedValue))
    } catch {}
  }, [key, storedValue])

  // migrate when key changes (e.g., login)
  useEffect(()=>{ setStoredValue(readValue()) }, [key])

  return [storedValue, setStoredValue]
}
