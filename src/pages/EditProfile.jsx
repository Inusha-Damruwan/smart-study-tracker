import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function EditProfile(){
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=>{
    let cancelled = false
    async function load(){
      const token = localStorage.getItem('token')
      if(!token){ navigate('/login'); return }
      try{
        const res = await fetch('http://localhost:4000/api/users/me', { headers: { Authorization: `Bearer ${token}` } })
        const data = await res.json()
        if(!res.ok){ localStorage.removeItem('token'); navigate('/login'); return }
        const u = data.user || data
        if(cancelled) return
        setName(u.name || '')
        setEmail(u.email || '')
      }catch(err){ console.error(err); setError('Failed to load'); localStorage.removeItem('token'); navigate('/login') }
      finally{ if(!cancelled) setLoading(false) }
    }
    load()
    return ()=>{ cancelled = true }
  }, [navigate])

  async function onSave(e){
    e.preventDefault()
    const token = localStorage.getItem('token')
    if(!token){ navigate('/login'); return }
    try{
      const res = await fetch('http://localhost:4000/api/users/me', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name, email })
      })
      const data = await res.json()
      if(!res.ok){ setError(data.msg || 'Update failed'); return }
      // don't store user in localStorage; profile page will re-fetch
      navigate('/profile')
    }catch(err){ console.error(err); setError('Network error') }
  }

  if(loading) return <div className="p-6">Loading...</div>

  return (
    <div className="min-h-screen flex items-start justify-center p-8">
      <form onSubmit={onSave} className="w-full max-w-2xl p-6 rounded-2xl uix-glass uix-accent-border space-y-4">
        <div>
          <label className="block text-sm text-[var(--uix-muted)]">Name</label>
          <input value={name} onChange={e=>setName(e.target.value)} className="w-full mt-1 p-2 rounded bg-white/5" />
        </div>
        <div>
          <label className="block text-sm text-[var(--uix-muted)]">Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} className="w-full mt-1 p-2 rounded bg-white/5" />
        </div>
        {error && <div className="text-sm text-red-400">{error}</div>}
        <div className="flex gap-3">
          <button className="px-4 py-2 rounded bg-gradient-to-br from-indigo-500 to-purple-500 text-white">Save</button>
          <button type="button" onClick={()=>navigate('/profile')} className="px-4 py-2 rounded bg-white/6">Cancel</button>
        </div>
      </form>
    </div>
  )
}
