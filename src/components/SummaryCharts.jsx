import { useMemo } from 'react'
import { PieChart, Pie, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts'
import { useAuth } from '../context/ExpensesContext'

export default function SummaryCharts(){
  const { items } = useAuth()

  const byCategory = useMemo(()=>{
    const m = {}
    for (const x of items) m[x.category] = (m[x.category]||0) + Number(x.amount||0)
    return Object.entries(m).map(([name, value])=>({ name, value }))
  }, [items])

  const byMonth = useMemo(()=>{
    const m = {}
    for (const x of items) {
      const k = (x.date||'').slice(0,7)
      m[k] = (m[k]||0) + Number(x.amount||0)
    }
    return Object.entries(m).sort((a,b)=>a[0].localeCompare(b[0])).map(([name,value])=>({ name, value }))
  }, [items])

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="card" style={{ height: 320 }}>
        <h3 className="font-semibold mb-2">By Category</h3>
        {byCategory.length ? (
          <ResponsiveContainer>
            <PieChart>
              <Pie data={byCategory} dataKey="value" nameKey="name" label />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        ) : <Empty/>}
      </div>

      <div className="card" style={{ height: 320 }}>
        <h3 className="font-semibold mb-2">By Month</h3>
        {byMonth.length ? (
          <ResponsiveContainer>
            <BarChart data={byMonth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" />
            </BarChart>
          </ResponsiveContainer>
        ) : <Empty/>}
      </div>
    </div>
  )
}

function Empty(){ return <div className="text-sm text-gray-500">Not enough data yet.</div> }
