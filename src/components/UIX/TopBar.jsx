import React, { useState } from 'react'
import NotificationsDropdown from './NotificationsDropdown'
import ProfileDropdown from './ProfileDropdown'

export default function TopBar({ onFilterChange = ()=>{}, onAddClick = ()=>{}, notifCount = 0 }){
  const [active, setActive] = useState('all')
  const tabs = [
    { key: 'all', label: 'All' },
    { key: 'today', label: 'Today' },
    { key: 'overdue', label: 'Overdue' }
  ]

  function handleTab(k){ setActive(k); onFilterChange(k) }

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
              <button key={t.key} onClick={()=>handleTab(t.key)} className={`px-3 py-1 rounded-lg text-sm ${active===t.key? 'bg-gradient-to-br from-indigo-500 to-purple-500 text-white font-semibold' : 'bg-white/6'}`}>{t.label}</button>
            ))}
          </div>

          <div className="flex items-center bg-white/6 rounded-lg px-3 py-2">
            <span className="text-gray-400 mr-2">🔍</span>
            <input className="bg-transparent outline-none text-sm w-64" placeholder="Search tasks, groups, assignees..." />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 text-gray-600">
        <NotificationsDropdown count={notifCount} />

        <button onClick={onAddClick} className="px-3 py-2 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-white font-semibold shadow-md hover:opacity-95">+ Add Task</button>

        <ProfileDropdown userName={'Inusha'} />
      </div>
    </header>
  )
}
