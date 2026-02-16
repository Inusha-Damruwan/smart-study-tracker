import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e){
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try{
      const res = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await res.json()
      if(!res.ok){
        // clear any existing token on auth failure
        localStorage.removeItem('token')
        const message = data.message || data.msg || data.error || 'Login failed'
        setError(message)
        setLoading(false)
        return
      }
      // store token only and navigate with replace to prevent back navigation
      if(data.token) localStorage.setItem('token', data.token)
      setSuccess('Login successful')
      setLoading(false)
      navigate('/', { replace: true })
    }catch(err){
      setError('Network error')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <form onSubmit={handleSubmit} className="w-full max-w-md p-6 rounded-2xl uix-glass uix-accent-border space-y-4">
        <div>
          <div className="text-lg font-semibold">Sign in</div>
          <div className="text-sm text-[var(--uix-muted)]">Use your account to access the dashboard</div>
        </div>

        {error && <div className="text-sm text-red-400">{error}</div>}
        {success && <div className="text-sm text-green-400">{success}</div>}

        <div>
          <label className="block text-sm text-[var(--uix-muted)]">Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} type="email" required className="w-full mt-2 p-3 rounded bg-white/5 outline-none" />
        </div>

        <div>
          <label className="block text-sm text-[var(--uix-muted)]">Password</label>
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" required className="w-full mt-2 p-3 rounded bg-white/5 outline-none" />
        </div>

        <div className="flex items-center justify-between">
          <button disabled={loading} className="px-4 py-2 rounded bg-gradient-to-br from-indigo-500 to-purple-500 text-white">{loading? 'Signing in...' : 'Sign in'}</button>
        </div>

        <div className="text-sm text-[var(--uix-muted)] mt-3">Don't have an account? <a href="/register" className="text-indigo-400 hover:underline">Register</a></div>
      </form>
    </div>
  )
}
