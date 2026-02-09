import React from 'react'

export default function RecentTasks({tasks=[]}){
  return (
    <div className="uix-glass p-4 rounded-2xl uix-fade-up">
      <div className="flex items-center justify-between mb-3">
        <div className="font-semibold">Recent Tasks</div>
        <div className="text-xs text-gray-500">See all</div>
      </div>
      <div className="space-y-3">
        {tasks.slice(0,5).map((t,i) => (
          <div key={t.id} className="flex items-center justify-between text-sm uix-card-soft uix-raise uix-stagger" style={{animationDelay:`${i*70}ms`}}>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full uix-avatar flex items-center justify-center text-xs">{t.assigneeInitials}</div>
              <div>
                <div className="font-medium uix-strong-text">{t.title}</div>
                <div className="text-xs uix-muted-text">{t.time}</div>
              </div>
            </div>
            <div className="text-xs uix-muted-text">{t.status}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
