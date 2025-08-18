import { useState } from 'react'
import { useAuth } from '../context/ExpensesContext'

const categories = ['Food','Transport','Shopping','Bills','Entertainment','Health','Education','Travel','Other']

export default function ExpenseForm({ onSubmit, initial }){
  const [form, setForm] = useState(initial || {
    title: '',
    amount: '',
    category: categories[0],
    date: new Date().toISOString().slice(0,10),
    note: ''
  })
  const { } = useAuth()

  const update = (k, v) => setForm(s => ({ ...s, [k]: v }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.title || !form.amount) return
    onSubmit({ ...form, amount: Number(form.amount) })
  }

  return (
    <form onSubmit={submit} className="grid md:grid-cols-2 gap-3">
      <div>
        <label className="label">Title</label>
        <input className="input" value={form.title} onChange={e=>update('title', e.target.value)} placeholder="e.g., Lunch at cafe" required />
      </div>
      <div>
        <label className="label">Amount</label>
        <input className="input" type="number" step="0.01" value={form.amount} onChange={e=>update('amount', e.target.value)} required />
      </div>
      <div>
        <label className="label">Category</label>
        <select className="input" value={form.category} onChange={e=>update('category', e.target.value)}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div>
        <label className="label">Date</label>
        <input className="input" type="date" value={form.date} onChange={e=>update('date', e.target.value)} />
      </div>
      <div className="md:col-span-2">
        <label className="label">Note</label>
        <input className="input" value={form.note} onChange={e=>update('note', e.target.value)} placeholder="optional" />
      </div>
      <div className="md:col-span-2 flex justify-end">
        <button className="btn" type="submit">Save</button>
      </div>
    </form>
  )
}
