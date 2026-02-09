import React from 'react'

export default function TaskCard({task, index=0}){
  return (
    <div className="task-card flex items-start gap-3 p-2 rounded-lg uix-card uix-raise uix-stagger uix-press" style={{animationDelay: `${index * 60}ms`}}>
      <div className="w-2.5 h-6 rounded-full shadow-sm mt-1" style={{background: task.color, boxShadow:`0 6px 18px ${task.color}33`}} />
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full uix-pulse" style={{background: task.color}} />
          <div className="text-sm uix-strong-text task-title">{task.title}</div>
        </div>
        <div className="text-xs uix-muted-text">{task.group}</div>
      </div>
      <div className="w-7 h-7 rounded-full uix-avatar flex items-center justify-center text-xs">{task.assigneeInitials}</div>
    </div>
  )
}
