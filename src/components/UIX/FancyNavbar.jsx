import React, { useState, useRef, useEffect } from 'react'
import '../../uix/uix.css'

export default function FancyNavbar({currentTab = 'tasks', onTabChange = ()=>{}, onAddClick = ()=>{}, onOpenProfile = ()=>{}, onOpenSettings = ()=>{}, notifCount = 0, onToggleTheme = ()=>{}}){
  const tabs = [
    { key: 'tasks', label: 'My Academic Tasks' },
    { key: 'goals', label: 'Academic Goals' },
    { key: 'monthly', label: 'Monthly Study Plan' }
  ]
  const activeLabel = tabs.find(t => t.key === currentTab)?.label || 'Overview'
  const [open, setOpen] = useState(false)
  const profileRef = useRef(null)

  useEffect(()=>{
    function onDocClick(e){
      if(profileRef.current && !profileRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('click', onDocClick)
    return ()=>document.removeEventListener('click', onDocClick)
  },[])
  return (
    <header className="h-20 flex items-center justify-between px-8 pr-8 uix-fade-up relative overflow-visible z-40" style={{borderBottom:'1px solid rgba(79,70,229,0.08)', background: 'linear-gradient(90deg, rgba(79,70,229,0.14), rgba(124,58,237,0.10))', boxShadow: '0 8px 30px rgba(79,70,229,0.06)', backdropFilter: 'blur(6px)'}}>
      <div className="flex items-center gap-6">
        <div className="flex flex-col justify-center">
          <div className="text-xs text-[var(--uix-muted)]">My Task</div>
          <div className="text-2xl font-bold text-[var(--uix-primary)] whitespace-nowrap leading-tight">{activeLabel}</div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex gap-2 items-center">
            {tabs.map(t => (
              <button key={t.key} onClick={()=>onTabChange(t.key)} className={`px-3 py-1 rounded-lg text-sm ${currentTab===t.key? 'bg-gradient-to-br from-indigo-500 to-purple-500 text-white font-semibold' : 'bg-white/6'}`}>{t.label}</button>
            ))}
          </div>

          <div className="flex items-center bg-white/6 rounded-lg px-3 py-2">
            <span className="text-gray-400 mr-2">🔍</span>
            <input className="bg-transparent outline-none text-sm w-64" placeholder="Search tasks, groups, assignees..." />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 text-gray-600">
        <div className="hidden sm:flex gap-2">
          <button className="px-3 py-1 rounded-full bg-white/6 text-sm">All</button>
          <button className="px-3 py-1 rounded-full hover:bg-white/8 text-sm">Today</button>
          <button className="px-3 py-1 rounded-full hover:bg-white/8 text-sm">Overdue</button>
        </div>

        <button onClick={onAddClick} className="px-3 py-2 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-white font-semibold shadow-md hover:opacity-95">+ Add Task</button>

        <div className="relative flex items-center gap-3">
          <button className="relative p-2 rounded hover:bg-white/6" title="Notifications">
            🔔
            {notifCount > 0 && <span className="absolute -top-1 -right-1 bg-red-400 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{notifCount}</span>}
          </button>

          <div ref={profileRef} className="relative">
            <button onClick={()=>setOpen(v=>!v)} className="flex items-center gap-2 bg-white/6 p-1 rounded-full">
              <div className="w-9 h-9 rounded-full uix-avatar flex items-center justify-center">IN</div>
              <div className="text-sm">Inusha</div>
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-56 bg-white/5 rounded-lg shadow-lg ring-1 ring-white/10 backdrop-blur-sm z-50 overflow-visible">
                <div className="p-3">
                  <div className="text-sm font-semibold">Inusha</div>
                  <div className="text-xs text-gray-400">inusha@example.com</div>
                </div>
                <div className="border-t border-white/6" />
                <button className="w-full text-left px-3 py-2 hover:bg-white/8" onClick={()=>{onOpenProfile(); setOpen(false)}}>View Profile</button>
                <button className="w-full text-left px-3 py-2 hover:bg-white/8" onClick={()=>{onOpenSettings(); setOpen(false)}}>Settings</button>
                <button className="w-full text-left px-3 py-2 hover:bg-white/8" onClick={()=>{onToggleTheme(); setOpen(false)}}>Toggle Theme</button>
                <button className="w-full text-left px-3 py-2 hover:bg-white/8" onClick={()=>{console.log('Help'); setOpen(false)}}>Help</button>
                <div className="border-t border-white/6" />
                <button className="w-full text-left px-3 py-2 text-red-400 hover:bg-white/8" onClick={()=>{console.log('Logout'); setOpen(false)}}>Logout</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
