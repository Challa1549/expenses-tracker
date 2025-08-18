import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/ExpensesContext'
import toast from 'react-hot-toast'

export default function Login(){
  const nav = useNavigate()
  const { setUser } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!email || !password) return
    setUser({ email, name: email.split('@')[0] })
    toast.success('Welcome back!')
    nav('/app')
  }

  return (
    <div className="min-h-screen grid place-items-center p-6">
      <form onSubmit={submit} className="card w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <div>
          <label className="label">Email</label>
          <input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="label">Password</label>
          <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        </div>
        <button className="btn w-full" type="submit">Login</button>
        <p className="text-sm">No account? <Link to="/register" className="underline">Register</Link></p>
      </form>
    </div>
  )
}
