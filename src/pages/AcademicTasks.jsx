import React from 'react'
import CalendarView from '../components/Calendar/CalendarView'
import { tasks } from '../data/tasks'
import { filterTasksByView } from '../utils/taskFilters'

export default function AcademicTasks({ view = 'all' }){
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

      <CalendarView tasks={filtered} />
    </div>
  )
}
