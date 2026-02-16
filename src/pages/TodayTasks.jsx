import React from 'react'
import { tasks } from '../data/tasks'

const parseDate = (s) => {
  const [y,m,d] = s.split('-').map(Number)
  return new Date(y, m-1, d)
}

export default function TodayTasks(){
  const today = new Date()
  const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
  const items = tasks.filter(t => t.category === 'tasks' && startOfDay(parseDate(t.date)).getTime() === startOfDay(today).getTime())

  return (
    <div className="p-6">
      <div className="p-6 rounded-lg uix-card">
        <div className="text-sm text-[var(--uix-muted)]">Tasks</div>
        <div className="text-2xl font-semibold mb-4">Today's Tasks</div>
        <div className="space-y-3">
          {items.length === 0 && <div className="text-sm text-[var(--uix-text)]/70">No tasks scheduled for today.</div>}
          {items.map(t => (
            <div key={t.id} className="p-3 rounded-lg uix-card flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">{t.title}</div>
                <div className="text-xs text-[var(--uix-muted)]">{t.group} • {t.date}</div>
              </div>
              <div className="text-sm text-[var(--uix-muted)]">{t.status}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
