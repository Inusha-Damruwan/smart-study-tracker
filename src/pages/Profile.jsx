import React from 'react'
import { Link } from 'react-router-dom'

function loadUser(){
  try{ return JSON.parse(localStorage.getItem('user')) }catch(e){return null}
}

export default function Profile(){
  const user = loadUser() || { name: 'Inusha', email: 'inusha@example.com', role: 'Student' }
  const initials = (user.name || 'U').split(' ').map(s=>s[0]).slice(0,2).join('').toUpperCase()

  return (
    <div className="min-h-screen flex items-start justify-center p-8">
      <div className="w-full max-w-2xl p-6 rounded-2xl uix-glass uix-accent-border">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-lg uix-avatar flex items-center justify-center text-2xl font-bold">{initials}</div>
          <div>
            <div className="text-xl font-semibold">{user.name}</div>
            <div className="text-sm text-[var(--uix-muted)]">{user.email}</div>
            <div className="text-sm text-[var(--uix-muted)]">{user.role}</div>
            <div className="mt-4 flex gap-3">
              <Link to="/profile/edit" className="px-4 py-2 rounded bg-white/6">Edit Profile</Link>
              <Link to="/settings" className="px-4 py-2 rounded bg-white/6">Settings</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
