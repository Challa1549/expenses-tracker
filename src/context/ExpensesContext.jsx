import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { v4 as uuid } from 'uuid'

const Ctx = createContext(null)
export const useAuth = () => useContext(Ctx)

const defaultCategories = ['Food','Transport','Shopping','Bills','Entertainment','Health','Education','Travel','Other']

export function ExpensesProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('et:theme','light')
  const [user, setUser] = useLocalStorage('et:user', null)
  const storageKey = user ? `et:${user.email}` : null
  const [items, setItems] = useLocalStorage(storageKey || 'et:anon', [])

  useEffect(()=>{
    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark'); else root.classList.remove('dark')
  }, [theme])

  // CRUD operations (frontend only)
  const add = (item) => {
    setItems(prev => [{ id: uuid(), ...item }, ...prev])
  }
  const update = (id, next) => {
    setItems(prev => prev.map(x => x.id===id ? { ...x, ...next } : x))
  }
  const remove = (id) => {
    setItems(prev => prev.filter(x => x.id !== id))
  }

  const value = useMemo(()=> ({
    theme, setTheme, user, setUser,
    items, add, update, remove, categories: defaultCategories
  }), [theme, user, items])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
