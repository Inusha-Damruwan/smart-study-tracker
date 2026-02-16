import React from 'react'
import { NavLink } from 'react-router-dom'
import '../../uix/uix.css'

const MENU = [
  { to: '/', label: 'Dashboard', icon: '🏠', color: 'from-blue-500 to-cyan-500' },
  { to: '/tasks', label: 'Tasks', icon: '📝', color: 'from-teal-500 to-green-500' },
  { to: '/goals', label: 'Academic Goals', icon: '🎯', color: 'from-purple-500 to-pink-500' },
  { to: '/monthly', label: 'Monthly Study Plan', icon: '📅', color: 'from-orange-500 to-red-500' }
]

export default function FancySidebar(){
  return (
    <aside className="w-72 p-6 flex-shrink-0 flex flex-col gap-6 uix-bg-gradient text-[var(--uix-text)]" style={{boxShadow:'inset 0 -40px 80px rgba(124,58,237,0.06)'}}>
      <div className="flex items-center gap-3 uix-stagger" style={{animationDelay: '0ms'}}>
        <div className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold uix-avatar">
          T
        </div>
        <div>
          <div className="text-lg font-semibold text-[var(--uix-text)]">Taskly</div>
          <div className="text-xs text-[var(--uix-text)]/80">Workspace</div>
        </div>
      </div>

      <nav className="flex-1 space-y-3">
        {MENU.map((item, idx) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({isActive}) => `flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all uix-stagger uix-raise ${isActive ? 'bg-white text-[var(--uix-primary)] font-medium' : 'hover:bg-white/6'}`}
            style={{animationDelay: `${(idx+1)*80}ms`}}
          >
            {({ isActive }) => (
              <>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg transition-transform ${`bg-gradient-to-br ${item.color} ${isActive ? '' : 'opacity-70 hover:opacity-100'}`}`}>
                  {item.icon}
                </div>
                <div className={`text-sm font-medium ${isActive ? 'text-[var(--uix-primary)]' : 'text-[var(--uix-text)]'}`}>{item.label}</div>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto space-y-2 uix-stagger" style={{animationDelay: '320ms'}}>
        <div className="text-sm text-[var(--uix-text)]/70 hover:text-[var(--uix-text)]/90 cursor-pointer transition">Config Layout</div>
        <div className="text-sm text-[var(--uix-text)]/70 hover:text-[var(--uix-text)]/90 cursor-pointer transition">All Dashboards</div>
      </div>
    </aside>
  )
}
