import { useMemo } from 'react'
import { useAuth } from '../context/ExpensesContext'

export default function SummaryCards(){
  const { items } = useAuth()
  const total = useMemo(()=> items.reduce((s,x)=> s + Number(x.amount||0), 0), [items])

  const byCategory = useMemo(()=> {
    const m = {}
    for (const x of items) m[x.category] = (m[x.category]||0) + Number(x.amount||0)
    const entries = Object.entries(m).sort((a,b)=>b[1]-a[1])
    return { entries, top: entries[0] || ['—',0] }
  }, [items])

  const month = new Date().toISOString().slice(0,7)
  const monthTotal = useMemo(()=> {
    return items.filter(x => (x.date||'').startsWith(month)).reduce((s,x)=>s+Number(x.amount||0),0)
  }, [items, month])

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="card">
        <div className="text-sm label">Total Spent</div>
        <div className="text-2xl font-bold mt-1">₹{total.toFixed(2)}</div>
      </div>
      <div className="card">
        <div className="text-sm label">Top Category</div>
        <div className="text-2xl font-bold mt-1">{byCategory.top[0]}</div>
        <div className="text-sm mt-1">₹{Number(byCategory.top[1]).toFixed(2)}</div>
      </div>
      <div className="card">
        <div className="text-sm label">This Month</div>
        <div className="text-2xl font-bold mt-1">₹{monthTotal.toFixed(2)}</div>
      </div>
    </div>
  )
}
