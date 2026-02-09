import React, { useEffect } from 'react'
import DayCell from './DayCell'

function generateMonthGrid(month = 1, year = 2026){
  // month: 1-12
  const first = new Date(year, month-1, 1)
  const daysInMonth = new Date(year, month, 0).getDate()
  // JS: getDay() 0=Sun .. 6=Sat. We want week starting Monday => map Sun->6, Mon->0, ...
  const weekDayOfFirst = (first.getDay() + 6) % 7

  const cells = []
  // leading empty cells
  for(let i=0;i<weekDayOfFirst;i++) cells.push(null)
  // days
  for(let d=1; d<=daysInMonth; d++) cells.push({ num: d, month, year })
  return cells
}

function taskMatchesDay(task, day){
  // task.date can be a number (day of month), an ISO date string, or an object {day,month,year}
  if(task == null) return false
  if(typeof task.date === 'number') return task.date === day.num
  if(typeof task.date === 'string'){
    // Parse YYYY-MM-DD manually to avoid timezone shifts
    const isoMatch = task.date.match(/^(\d{4})-(\d{2})-(\d{2})$/)
    if(isoMatch){
      const y = Number(isoMatch[1])
      const m = Number(isoMatch[2])
      const d = Number(isoMatch[3])
      return d === day.num && m === day.month && y === day.year
    }
    // Fallback to Date parsing for other formats
    const parsed = new Date(task.date)
    if(isNaN(parsed)) return false
    return parsed.getDate() === day.num && (parsed.getMonth()+1) === day.month && parsed.getFullYear() === day.year
  }
  if(typeof task.date === 'object'){
    return (task.date.day === day.num) && (task.date.month === day.month) && (task.date.year === day.year)
  }
  return false
}

export default function CalendarView({tasks = [], month=2, year=2026}){
  const days = generateMonthGrid(month, year)
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December']

  // Debug: log task mappings
  useEffect(() => {
    const mapping = {}
    days.forEach(day => {
      if(day){
        const dayKey = `${day.year}-${String(day.month).padStart(2,'0')}-${String(day.num).padStart(2,'0')}`
        const dayTasks = tasks.filter(t => taskMatchesDay(t, day))
        if(dayTasks.length > 0){
          mapping[dayKey] = dayTasks.map(t => t.title)
        }
      }
    })
    console.log('[Calendar Debug]', mapping)
  }, [tasks, days])

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-sm text-gray-500">{monthNames[month-1]} {year}</div>
          <div className="text-2xl font-semibold">Calendar</div>
        </div>
        <div className="text-sm text-gray-600">Mon – Sun</div>
      </div>

      <div className="grid grid-cols-7 gap-3">
        {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(h => (
          <div key={h} className="text-xs text-gray-500 text-center">{h}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-3 mt-3">
        {days.map((day, idx) => (
          <DayCell key={idx} day={day} tasks={day ? tasks.filter(t => taskMatchesDay(t, day)) : []} />
        ))}
      </div>
    </div>
  )
}
