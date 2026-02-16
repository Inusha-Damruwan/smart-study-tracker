import React, { useEffect, useState } from 'react'
import CalendarView from '../components/Calendar/CalendarView'
import AddMonthlyPlan from '../components/Calendar/AddMonthlyPlan'
import { tasks as fallbackTasks } from '../data/tasks'

export default function MonthlyStudyPlan(){
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [monthlyPlans, setMonthlyPlans] = useState([])

  const token = localStorage.getItem('token')

  useEffect(()=>{ fetchTasks() }, [])
  useEffect(()=>{ fetchPlans() }, [])

  function handlePlanUpdated(updated){
    setMonthlyPlans(prev => prev.map(p => p._id === updated._id ? updated : p))
  }

  function handlePlanDeleted(id){
    setMonthlyPlans(prev => prev.filter(p => p._id !== id))
  }

  async function fetchTasks(){
    setLoading(true); setError('')
    try{
      const headers = token ? { Authorization: `Bearer ${token}` } : {}
      const res = await fetch('http://localhost:4000/api/tasks', { headers })
      const data = await res.json()
      console.log('GET /api/tasks (calendar)', res.status, data)
      if(!res.ok) setTasks(fallbackTasks)
      else setTasks(data)
    }catch(err){ console.error(err); setError('Network error'); setTasks(fallbackTasks) }
    finally{ setLoading(false) }
  }

  async function fetchPlans(){
    try{
      const headers = token ? { Authorization: `Bearer ${token}` } : {}
      const res = await fetch('http://localhost:4000/api/monthly', { headers })
      const data = await res.json()
      if(res.ok) setMonthlyPlans(data)
      else setMonthlyPlans([])
    }catch(err){ console.error(err); setMonthlyPlans([]) }
  }

  const now = new Date()
  const currentMonth = now.getMonth() + 1 // 1-12 expected by CalendarView
  const currentYear = now.getFullYear()

  return (
    <div className="p-6">
      <div className="p-6 rounded-lg uix-card">
        <div className="mb-4">
          <div className="text-sm text-gray-500">Monthly</div>
          <div className="text-2xl font-semibold">Study Plan</div>
        </div>

        {error && <div className="text-sm text-red-400">{error}</div>}
        {loading && <div className="text-sm text-[var(--uix-muted)]">Loading tasks...</div>}

        <AddMonthlyPlan onCreated={(newItem)=>{ setMonthlyPlans(prev=>[newItem, ...prev]) }} />

        <div>
          <CalendarView tasks={tasks} plans={monthlyPlans} month={currentMonth} year={currentYear} onPlanUpdated={handlePlanUpdated} onPlanDeleted={handlePlanDeleted} />
        </div>
      </div>
    </div>
  )
}
