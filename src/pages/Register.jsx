import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e){
    e.preventDefault()
    setError('')
    setLoading(true)
    try{
      const res = await fetch('http://localhost:4000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      })
      const data = await res.json()
      if(!res.ok){
        setError(data.msg || data.error || 'Registration failed')
        setLoading(false)
        return
      }
      if(data.token) localStorage.setItem('token', data.token)
      setLoading(false)
      navigate('/')
    }catch(err){
      setError('Network error')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <form onSubmit={handleSubmit} className="w-full max-w-md p-6 rounded-2xl uix-glass uix-accent-border space-y-4">
        <div>
          <div className="text-lg font-semibold">Create account</div>
          <div className="text-sm text-[var(--uix-muted)]">Register to access the dashboard</div>
        </div>

        {error && <div className="text-sm text-red-400">{error}</div>}

        <div>
          <label className="block text-sm text-[var(--uix-muted)]">Full name</label>
          <input value={name} onChange={e=>setName(e.target.value)} required className="w-full mt-2 p-3 rounded bg-white/5 outline-none" />
        </div>

        <div>
          <label className="block text-sm text-[var(--uix-muted)]">Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} type="email" required className="w-full mt-2 p-3 rounded bg-white/5 outline-none" />
        </div>

        <div>
          <label className="block text-sm text-[var(--uix-muted)]">Password</label>
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" required className="w-full mt-2 p-3 rounded bg-white/5 outline-none" />
        </div>

        <div className="flex items-center justify-between">
          <button disabled={loading} className="px-4 py-2 rounded bg-gradient-to-br from-indigo-500 to-purple-500 text-white">{loading? 'Creating...' : 'Create account'}</button>
        </div>
      </form>
    </div>
  )
}
