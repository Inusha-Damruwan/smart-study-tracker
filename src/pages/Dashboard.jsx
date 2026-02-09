import React from 'react'
import TaskGroupCard from '../components/TaskGroup/TaskGroupCard'
import RecentTasks from '../components/RightPanel/RecentTasks'
import DailyProgress from '../components/RightPanel/DailyProgress'
import { tasks, groups } from '../data/tasks'
import { useState, useEffect } from 'react'

export default function Dashboard(){
  const [tab, setTab] = useState('tasks')
  const [notifCount, setNotifCount] = useState(2)
  const [taskView, setTaskView] = useState('all')
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')

  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light')
    localStorage.setItem('theme', theme)
  },[theme])

  // date helpers
  const today = new Date()
  const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
  const parseDate = (s) => {
    const [y,m,day] = s.split('-').map(Number)
    return new Date(y, m-1, day)
  }

  const taskItems = tasks.filter(t => t.category === 'tasks')
  const total = taskItems.length
  const completed = taskItems.filter(t => t.status === 'Done').length
  const pending = taskItems.filter(t => t.status !== 'Done').length
  const overdueList = taskItems.filter(t => parseDate(t.date) < startOfDay(today) && t.status !== 'Done')
  const todays = taskItems.filter(t => startOfDay(parseDate(t.date)).getTime() === startOfDay(today).getTime())
  const upcoming = taskItems.filter(t => {
    const d = parseDate(t.date)
    const diff = Math.floor((startOfDay(d) - startOfDay(today)) / (1000*60*60*24))
    return diff >= 0 && diff <= 7
  })

  const completionPct = total ? Math.round((completed/total)*100) : 0

  return (
    <div className="grid grid-cols-12 gap-6 overflow-y-auto min-w-0">
      <div className="col-span-2 space-y-4 min-w-0">
        {groups.map(g => <TaskGroupCard key={g.id} group={g} />)}
      </div>

      <div className="col-span-7 rounded-2xl uix-glass uix-accent-border min-w-0">
        <div className="p-6">
          <div className="text-sm text-[var(--uix-muted)]">Overview</div>
          <div className="text-2xl font-semibold">Dashboard</div>
          <div className="mt-4 text-sm text-[var(--uix-text)]/80">Summary view and quick access to your academic tasks, goals, and monthly study plan.</div>

          <div className="mt-6 grid grid-cols-4 gap-4">
            <div className="p-4 rounded-lg uix-card">
              <div className="text-sm text-[var(--uix-muted)]">Total Tasks</div>
              <div className="text-2xl font-semibold">{total}</div>
            </div>
            <div className="p-4 rounded-lg uix-card">
              <div className="text-sm text-[var(--uix-muted)]">Completed</div>
              <div className="text-2xl font-semibold">{completed}</div>
            </div>
            <div className="p-4 rounded-lg uix-card">
              <div className="text-sm text-[var(--uix-muted)]">Pending</div>
              <div className="text-2xl font-semibold">{pending}</div>
            </div>
            <div className="p-4 rounded-lg uix-card">
              <div className="text-sm text-[var(--uix-muted)]">Overdue</div>
              <div className="text-2xl font-semibold">{overdueList.length}</div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-6">
            <div className="p-4 rounded-lg uix-card">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-[var(--uix-muted)]">Today's Tasks</div>
                  <div className="text-lg font-semibold">{todays.length} task{todays.length !== 1 ? 's' : ''}</div>
                </div>
              </div>
              <div className="mt-3 space-y-2">
                {todays.length === 0 && <div className="text-sm text-[var(--uix-text)]/70">No tasks for today — enjoy your focus time.</div>}
                {todays.map(t => (
                  <div key={t.id} className="p-2 rounded-md uix-card flex items-center justify-between">
                    <div className="text-sm font-medium">{t.title}</div>
                    <div className="text-xs text-[var(--uix-muted)]">{t.date}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-lg uix-card">
              <div className="text-sm text-[var(--uix-muted)]">Weekly Progress</div>
              <div className="text-lg font-semibold">{completionPct}% complete</div>
              <div className="w-full bg-white/6 h-2 rounded-full mt-3 overflow-hidden">
                <div className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" style={{width: `${completionPct}%`}} />
              </div>
              <div className="mt-3">
                <div className="text-sm text-[var(--uix-muted)]">Upcoming Deadlines</div>
                <div className="mt-2 space-y-2">
                  {upcoming.length === 0 && <div className="text-sm text-[var(--uix-text)]/70">No deadlines in the next 7 days.</div>}
                  {upcoming.map(u => (
                    <div key={u.id} className="flex items-center justify-between p-2 rounded-md uix-card">
                      <div className="text-sm">{u.title}</div>
                      <div className="text-xs text-[var(--uix-muted)]">{u.date}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {overdueList.length > 0 && (
            <div className="mt-6 p-4 rounded-lg uix-card">
              <div className="text-sm text-[var(--uix-muted)]">Overdue Tasks</div>
              <div className="mt-3 space-y-2">
                {overdueList.map(o => (
                  <div key={o.id} className="p-2 rounded-md uix-card flex items-center justify-between">
                    <div className="text-sm font-medium">{o.title}</div>
                    <div className="text-xs text-red-400">{o.date}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="col-span-3 space-y-4 min-w-0">
        <RecentTasks tasks={tasks} />
        <DailyProgress percent={65} />
      </div>
    </div>
  )
}
