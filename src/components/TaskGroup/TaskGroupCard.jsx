import React from 'react'

export default function TaskGroupCard({group}){
  return (
    <div className="uix-glass p-4 rounded-2xl uix-fade-up">
      <div className="text-sm font-semibold">{group.title}</div>
      <div className="text-xs text-gray-500 mt-1">{group.desc}</div>
      <div className="h-2 bg-white/20 rounded-full mt-3 overflow-hidden">
        <div className="h-full" style={{width: `${group.progress}%`, background: 'linear-gradient(90deg, var(--uix-primary), var(--uix-accent))'}} />
      </div>
      <div className="flex items-center mt-3 gap-2 text-xs">
        {group.users.map(u => (
          <div key={u} className="w-7 h-7 bg-gray-200 rounded-full flex items-center justify-center">{u}</div>
        ))}
      </div>
    </div>
  )
}
