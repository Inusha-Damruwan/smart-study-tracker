import React from 'react'
import TaskGroupCard from '../components/TaskGroup/TaskGroupCard'
import RecentTasks from '../components/RightPanel/RecentTasks'
import DailyProgress from '../components/RightPanel/DailyProgress'
import { groups } from '../data/tasks'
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

  // tasks from backend
  const [tasks, setTasks] = useState([])
  const [loadingTasks, setLoadingTasks] = useState(false)

  // date helpers
  const normalize = (v) => {
    if(!v) return null
    const d = new Date(v)
    if(isNaN(d)) return null
    return d.toISOString().split('T')[0]
  }
  const today = normalize(new Date())

  useEffect(()=>{
    async function load(){
      setLoadingTasks(true)
      try{
        const token = localStorage.getItem('token')
        const res = await fetch('http://localhost:4000/api/tasks', { headers: { ...(token? { Authorization: `Bearer ${token}` } : {}) } })
        const data = await res.json()
        if(res.ok && Array.isArray(data)){
          // normalize fields and ensure _id -> id
          const mapped = data.map(t => ({
            id: t._id || t.id,
            _id: t._id || t.id,
            title: t.title,
            status: t.status || 'pending',
            dueDate: normalize(t.dueDate || t.due || t.date),
            createdAt: t.createdAt || t.created_at || null
          }))
          setTasks(mapped)
        }else{
          setTasks([])
        }
      }catch(err){
        console.error(err)
        setTasks([])
      }finally{ setLoadingTasks(false) }
    }
    load()
  }, [])

  const taskItems = tasks
  const total = taskItems.length
  const completed = taskItems.filter(t => String(t.status).toLowerCase() === 'completed').length
  const pending = taskItems.filter(t => String(t.status).toLowerCase() === 'pending').length

  const overdueList = taskItems.filter(t => t.dueDate && String(t.status).toLowerCase() === 'pending' && t.dueDate < today)
  // Compute today's tasks using normalized YYYY-MM-DD comparison and memoize
  const todaysInfo = React.useMemo(() => {
    const todayIso = today // already YYYY-MM-DD
    const todaysTasks = taskItems.filter(t => {
      if(!t.dueDate) return false
      const d = new Date(t.dueDate)
      if(isNaN(d)) return false
      const iso = d.toISOString().split('T')[0]
      return iso === todayIso
    })

    const completedToday = todaysTasks.filter(t => (t.status || '').toLowerCase() === 'completed').length
    const percent = todaysTasks.length ? Math.round((completedToday / todaysTasks.length) * 100) : 0

    // Debug logs (temporary) to help trace why progress might be 0
    console.log('DailyProgress debug - today:', todayIso)
    console.log('DailyProgress debug - todaysTasks count:', todaysTasks.length, 'tasks:', todaysTasks)
    console.log('DailyProgress debug - completedToday:', completedToday)

    return { total: todaysTasks.length, completed: completedToday, percent, tasks: todaysTasks }
  }, [taskItems, today])

  const upcoming = taskItems.filter(t => {
    if(!t.dueDate) return false
    const d = new Date(t.dueDate)
    const diff = Math.floor((new Date(t.dueDate) - new Date()) / (1000*60*60*24))
    return diff >= 0 && diff <= 7
  })

  // Weekly progress: tasks created OR due in last 7 days
  const sevenDaysAgo = () => {
    const now = new Date()
    now.setDate(now.getDate() - 7)
    return now
  }
  function withinLast7(v){
    if(!v) return false
    const d = new Date(v)
    return d >= sevenDaysAgo()
  }
  const weeklyTasks = taskItems.filter(t => withinLast7(t.createdAt) || withinLast7(t.dueDate))
  const weeklyCompleted = weeklyTasks.filter(t => String(t.status).toLowerCase() === 'completed').length
  const completionPct = weeklyTasks.length ? Math.round((weeklyCompleted / weeklyTasks.length) * 100) : 0

  // Recent tasks (right panel) - newest first, last 5
  function relativeTime(iso){
    if(!iso) return ''
    const d = new Date(iso)
    const diff = Math.floor((Date.now() - d.getTime()) / (1000*60*60*24))
    if(diff <= 0) return 'today'
    if(diff === 1) return '1d ago'
    return `${diff}d ago`
  }

  const recentTasks = [...taskItems].sort((a,b)=> new Date(b.createdAt || 0) - new Date(a.createdAt || 0)).slice(0,5).map(t=>({
    id: t.id,
    title: t.title,
    status: t.status,
    time: relativeTime(t.createdAt),
    assigneeInitials: (t.title || '').split(' ').map(p=>p[0]).slice(0,2).join('').toUpperCase()
  }))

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
                  <div className="text-lg font-semibold">{todaysInfo.total} task{todaysInfo.total !== 1 ? 's' : ''}</div>
                </div>
              </div>
              <div className="mt-3 space-y-2">
                {todaysInfo.total === 0 && <div className="text-sm text-[var(--uix-text)]/70">No tasks for today — enjoy your focus time.</div>}
                {todaysInfo.tasks.map(t => (
                  <div key={t.id} className="p-2 rounded-md uix-card flex items-center justify-between">
                    <div className="text-sm font-medium">{t.title}</div>
                    <div className="text-xs text-[var(--uix-muted)]">{t.dueDate}</div>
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
                      <div className="text-xs text-[var(--uix-muted)]">{u.dueDate}</div>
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
                    <div className="text-xs text-red-400">{o.dueDate}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="col-span-3 space-y-4 min-w-0">
        <RecentTasks tasks={recentTasks} />
        <DailyProgress percent={todaysInfo.percent} />
      </div>
    </div>
  )
}
