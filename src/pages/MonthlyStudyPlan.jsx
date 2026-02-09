import React from 'react'
import CalendarView from '../components/Calendar/CalendarView'
import { tasks } from '../data/tasks'

export default function MonthlyStudyPlan(){
  const filtered = tasks.filter(t => t.category === 'monthly')
  return (
    <div className="p-6">
      <div className="p-6 rounded-lg uix-card">
        <div className="mb-4">
          <div className="text-sm text-gray-500">Monthly</div>
          <div className="text-2xl font-semibold">Study Plan</div>
        </div>

        <div>
          <CalendarView tasks={filtered} />
        </div>
      </div>
    </div>
  )
}
