import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function loadUser(){
  try{ return JSON.parse(localStorage.getItem('user')) }catch(e){return null}
}

export default function EditProfile(){
  const navigate = useNavigate()
  const existing = loadUser() || { name: 'Inusha', email: 'inusha@example.com' }
  const [name, setName] = useState(existing.name)
  const [email, setEmail] = useState(existing.email)

  function onSave(e){
    e.preventDefault()
    const updated = { ...existing, name, email }
    localStorage.setItem('user', JSON.stringify(updated))
    navigate('/profile')
  }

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
        <div className="flex gap-3">
          <button className="px-4 py-2 rounded bg-gradient-to-br from-indigo-500 to-purple-500 text-white">Save</button>
          <button type="button" onClick={()=>navigate('/profile')} className="px-4 py-2 rounded bg-white/6">Cancel</button>
        </div>
      </form>
    </div>
  )
}
