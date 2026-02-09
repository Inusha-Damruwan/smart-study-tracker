import React from 'react'
import TaskCard from './TaskCard'

export default function DayCell({day, tasks=[]}){
  if(!day){
    return (
      <div className="min-h-[90px] p-2 rounded-lg bg-transparent" />
    )
  }

  const today = new Date()
  const isToday = day.num === today.getDate() && day.month === (today.getMonth() + 1) && day.year === today.getFullYear()

  return (
    <div className={`min-h-[90px] p-2 rounded-lg border transition-all flex flex-col ${isToday? 'border-indigo-300 bg-gradient-to-br from-indigo-50 to-purple-50' : 'uix-card hover:scale-[1.01]'}`}>
      <div className="text-sm font-medium mb-1">{day.num}</div>
      <div className="flex-1 overflow-auto space-y-2 pr-1" style={{maxHeight: '220px'}}>
        {tasks.map((t,i) => <TaskCard key={t.id} task={t} index={i} />)}
      </div>
    </div>
  )
}
