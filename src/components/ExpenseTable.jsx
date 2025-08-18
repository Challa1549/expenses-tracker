import { useMemo, useState } from 'react'
import { useAuth } from '../context/ExpensesContext'
import Modal from './Modal'
import ExpenseForm from './ExpenseForm'

export default function ExpenseTable({ query }){
  const { items, update, remove } = useAuth()
  const [editing, setEditing] = useState(null)
  const [open, setOpen] = useState(false)

  const filtered = useMemo(() => {
    return items.filter(x => {
      const txt = (x.title + ' ' + (x.note || '') + ' ' + x.category).toLowerCase()
      const okTxt = query.text ? txt.includes(query.text.toLowerCase()) : true
      const okCat = query.category ? x.category === query.category : true
      const okFrom = query.from ? new Date(x.date) >= new Date(query.from) : true
      const okTo = query.to ? new Date(x.date) <= new Date(query.to) : true
      return okTxt && okCat && okFrom && okTo
    })
  }, [items, query])

  const startEdit = (row) => { setEditing(row); setOpen(true) }
  const onSave = (patch) => { update(editing.id, patch); setOpen(false); setEditing(null) }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left text-gray-600 dark:text-neutral-400 border-b border-gray-100 dark:border-neutral-800">
            <th className="py-2 pr-4">Date</th>
            <th className="py-2 pr-4">Title</th>
            <th className="py-2 pr-4">Category</th>
            <th className="py-2 pr-4">Amount</th>
            <th className="py-2 pr-4">Note</th>
            <th className="py-2 pr-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(row => (
            <tr key={row.id} className="border-b border-gray-100 dark:border-neutral-800 hover:bg-gray-50 dark:hover:bg-neutral-900">
              <td className="py-2 pr-4">{new Date(row.date).toLocaleDateString()}</td>
              <td className="py-2 pr-4">{row.title}</td>
              <td className="py-2 pr-4"><span className="chip">{row.category}</span></td>
              <td className="py-2 pr-4 font-medium">₹{Number(row.amount).toFixed(2)}</td>
              <td className="py-2 pr-4">{row.note}</td>
              <td className="py-2 pr-4 space-x-2">
                <button className="btn-ghost" onClick={()=>startEdit(row)}>✏️ Edit</button>
                <button className="btn-ghost" onClick={()=>remove(row.id)}>🗑️ Delete</button>
              </td>
            </tr>
          ))}
          {filtered.length===0 && (
            <tr><td colSpan="6" className="py-6 text-center text-gray-500 dark:text-neutral-400">No expenses match the filters.</td></tr>
          )}
        </tbody>
      </table>

      <Modal open={open} onClose={()=>{setOpen(false); setEditing(null)}} title="Edit Expense" footer={null}>
        {editing && <ExpenseForm initial={editing} onSubmit={onSave} />}
      </Modal>
    </div>
  )
}
