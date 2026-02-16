import React, { useEffect, useState } from 'react'
import CalendarView from '../components/Calendar/CalendarView'
import { tasks as fallbackTasks } from '../data/tasks'
import { filterTasksByView } from '../utils/taskFilters'
import { useLocation } from 'react-router-dom'

export default function AcademicTasks({ view = 'all' }){
  const location = useLocation()
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const token = localStorage.getItem('token')

  useEffect(()=>{
    fetchTasks()
    // refetch when navigation requests it
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state && location.state.refetch])

  async function fetchTasks(){
    setLoading(true)
    setError('')
    try{
      const res = await fetch('http://localhost:4000/api/tasks', {
        headers: { Authorization: token ? `Bearer ${token}` : '' }
      })
      const data = await res.json()
      console.log('GET /api/tasks', res.status, data)
      if(!res.ok){ setError(data.msg || 'Failed to load tasks'); setTasks(fallbackTasks) }
      else setTasks(data)
    }catch(err){
      console.error(err)
      setError('Network error')
      setTasks(fallbackTasks)
    }finally{ setLoading(false) }
  }

  const base = tasks.filter(t => t.category === 'tasks')
  const filtered = filterTasksByView(base, view)
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-sm text-[var(--uix-muted)]">My Academic Tasks</div>
          <div className="text-2xl font-semibold">Tasks & Assignments</div>
        </div>
      </div>

      {error && <div className="text-sm text-red-400">{error}</div>}
      {loading && <div className="text-sm text-[var(--uix-muted)]">Loading tasks...</div>}

      <CalendarView tasks={filtered} />
    </div>
  )
}
