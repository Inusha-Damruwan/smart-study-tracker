import React from 'react'
import TaskCard from './TaskCard'
import PlanItem from './PlanItem'

export default function DayCell({day, tasks=[]}){
  console.log('DAY TASKS:', tasks)
  if(!day){
    return (
      <div className="min-h-[90px] p-2 rounded-lg bg-transparent" />
    )
  }

  const today = new Date()
  const isToday = day.num === today.getDate() && day.month === (today.getMonth() + 1) && day.year === today.getFullYear()

  return (
    <div className={`relative min-h-[90px] p-2 rounded-lg border transition-all flex flex-col ${isToday? 'border-indigo-300 bg-gradient-to-br from-indigo-50 to-purple-50' : 'uix-card hover:scale-[1.01]'}`}>
      <div className="absolute top-2 right-2 text-sm font-medium pointer-events-none">{day.num}</div>
      <div className="flex-1 overflow-auto space-y-2 pr-1 pt-6" style={{maxHeight: '220px'}}>
        {tasks.map((t,i) => (
          t && (t.studyDate ? (
            <PlanItem key={t._id || t.id || i} plan={t} index={i} onUpdated={t.onUpdated} onDeleted={t.onDeleted} />
          ) : (
            <TaskCard key={t._id || t.id || i} task={t} index={i} />
          ))
        ))}
      </div>
    </div>
  )
}
