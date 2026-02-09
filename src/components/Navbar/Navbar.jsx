import React from 'react'
import '../../uix/uix.css'

const TABS = ['Dashboard','Data Stream','Analysis','Users']

export default function Navbar(){
  return (
    <header className="h-16 flex items-center justify-between px-6 ml-72 uix-glass uix-fade-up" style={{borderBottom:'1px solid rgba(79,70,229,0.06)'}}>
      <div className="flex items-center gap-6">
        <div>
          <div className="text-sm uix-muted-text">My Task</div>
          <div className="text-lg uix-strong-text">Overview</div>
        </div>
        <div className="flex gap-2 items-center text-sm">
          {TABS.map((t, idx) => (
            <div key={t} className={`px-3 py-1 rounded-lg cursor-pointer transition ${idx===0? 'uix-pill' : 'text-[var(--uix-muted)] hover:text-[var(--uix-primary)]'}`}>
              {t}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4 text-gray-600">
        <button className="p-2 rounded hover:bg-white/8">🔍</button>
        <button className="p-2 rounded hover:bg-white/8">🔔</button>
        <button className="p-2 rounded hover:bg-white/8">⚙️</button>
        <div className="flex items-center gap-2 bg-white/6 p-1 rounded-full">
          <div className="w-8 h-8 rounded-full uix-avatar flex items-center justify-center">IN</div>
          <div className="text-sm">Inusha</div>
        </div>
      </div>
    </header>
  )
}
