import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import NotificationsDropdown from './NotificationsDropdown'
import ProfileDropdown from './ProfileDropdown'

// TopBar fetches the current user from the backend using the stored JWT token

export default function TopBar({ onFilterChange = ()=>{}, onAddClick = ()=>{}, notifCount = 0 }){
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [searchLoading, setSearchLoading] = useState(false)

  useEffect(()=>{
    let cancelled = false
    async function load(){
      const token = localStorage.getItem('token')
      if(!token){ navigate('/login'); return }
      try{
        const res = await fetch('http://localhost:4000/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
        const data = await res.json()
        if(!res.ok){ localStorage.removeItem('token'); navigate('/login'); return }
        const u = data.user || data
        if(cancelled) return
        setUser(u)
      }catch(err){ console.error('TopBar fetch user failed', err); localStorage.removeItem('token'); navigate('/login') }
    }
    load()
    return ()=>{ cancelled = true }
  }, [navigate])

  // Debounced search: query backend and pass results to onFilterChange
  useEffect(()=>{
    const token = localStorage.getItem('token')
    if(!token) return
    const q = (searchTerm || '').trim()
    if(q.length < 2){
      onFilterChange([])
      return
    }
    let cancelled = false
    const iid = setTimeout(async ()=>{
      setSearchLoading(true)
      try{
        const res = await fetch(`http://localhost:4000/api/tasks?search=${encodeURIComponent(q)}`, { headers: { Authorization: `Bearer ${token}` } })
        const data = await res.json()
        if(!cancelled) onFilterChange(data.tasks || [])
      }catch(err){ console.error('Search failed', err); if(!cancelled) onFilterChange([]) }
      finally{ if(!cancelled) setSearchLoading(false) }
    }, 500)
    return ()=>{ cancelled = true; clearTimeout(iid) }
  }, [searchTerm, onFilterChange])
  const tabs = [
    { to: '/tasks', label: 'All' },
    { to: '/tasks/today', label: 'Today' },
    { to: '/tasks/overdue', label: 'Overdue' }
  ]

  return (
    <header className="h-20 flex items-center justify-between px-8 pr-8 uix-fade-up relative overflow-visible z-40" style={{borderBottom:'1px solid rgba(79,70,229,0.08)', background: 'linear-gradient(90deg, rgba(79,70,229,0.14), rgba(124,58,237,0.10))', boxShadow: '0 8px 30px rgba(79,70,229,0.06)', backdropFilter: 'blur(6px)'}}>
      <div className="flex items-center gap-6 min-w-0">
        <div className="flex flex-col justify-center">
          <div className="text-xs text-[var(--uix-muted)]">My Task</div>
          <div className="text-2xl font-bold text-[var(--uix-primary)] whitespace-nowrap leading-tight">Tasks & Assignments</div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex gap-2 items-center">
            {tabs.map(t => (
              <NavLink key={t.to} to={t.to} className={({isActive}) => `px-3 py-1 rounded-lg text-sm ${isActive ? 'bg-gradient-to-br from-indigo-500 to-purple-500 text-white font-semibold' : 'bg-white/6'}`}>
                {t.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center bg-white/6 rounded-lg px-3 py-2">
            <span className="text-gray-400 mr-2">🔍</span>
            <input value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} className="bg-transparent outline-none text-sm w-64" placeholder="Search tasks, groups, assignees..." />
            {searchLoading && <div className="text-xs text-[var(--uix-muted)] ml-2">Searching…</div>}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 text-gray-600">
        <NotificationsDropdown count={notifCount} />

        <button onClick={onAddClick} className="px-3 py-2 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-white font-semibold shadow-md hover:opacity-95">+ Add Task</button>

        <ProfileDropdown user={user} />
      </div>
    </header>
  )
}
