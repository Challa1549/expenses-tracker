import { useMemo, useState } from 'react'
import Navbar from '../components/Navbar'
import Modal from '../components/Modal'
import ExpenseForm from '../components/ExpenseForm'
import ExpenseTable from '../components/ExpenseTable'
import SummaryCards from '../components/SummaryCards'
import { useAuth } from '../context/ExpensesContext'
import toast from 'react-hot-toast'

export default function Dashboard(){
  const { add, categories } = useAuth()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState({ text: '', category: '', from: '', to: '' })

  const onAdd = (item) => {
    add(item)
    toast.success('Expense added')
    setOpen(false)
  }

  const hasFilters = useMemo(()=> Object.values(query).some(Boolean), [query])

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="p-4 md:p-8 space-y-6">
        <SummaryCards />

        <section className="card">
          <div className="flex flex-col md:flex-row md:items-end gap-3">
            <div className="flex-1">
              <label className="label">Search</label>
              <input className="input" placeholder="title, note, category..." value={query.text} onChange={e=>setQuery(q=>({...q, text:e.target.value}))} />
            </div>
            <div className="w-full md:w-48">
              <label className="label">Category</label>
              <select className="input" value={query.category} onChange={e=>setQuery(q=>({...q, category:e.target.value}))}>
                <option value="">All</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">From</label>
              <input className="input" type="date" value={query.from} onChange={e=>setQuery(q=>({...q, from:e.target.value}))} />
            </div>
            <div>
              <label className="label">To</label>
              <input className="input" type="date" value={query.to} onChange={e=>setQuery(q=>({...q, to:e.target.value}))} />
            </div>
            <div className="flex gap-2">
              <button className="btn" onClick={()=>setOpen(true)}>＋ Add Expense</button>
              {hasFilters && <button className="btn-ghost" onClick={()=>setQuery({ text:'', category:'', from:'', to:'' })}>Reset</button>}
            </div>
          </div>
        </section>

        <section className="card">
          <ExpenseTable query={query} />
        </section>
      </main>

      <Modal open={open} onClose={()=>setOpen(false)} title="Add Expense" footer={null}>
        <ExpenseForm onSubmit={onAdd} />
      </Modal>
    </div>
  )
}
