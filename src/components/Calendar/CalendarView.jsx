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

function normalizeDate(value){
  if(!value) return null
  try{
    if(typeof value === 'string'){
      const isoMatch = value.match(/^(\d{4})-(\d{2})-(\d{2})$/)
      if(isoMatch) return `${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}`
    }
    if(value instanceof Date) return value.toISOString().split('T')[0]
    if(typeof value === 'object'){
      if(value.year && value.month && value.day){
        const mm = String(value.month).padStart(2,'0')
        const dd = String(value.day).padStart(2,'0')
        return `${value.year}-${mm}-${dd}`
      }
    }
    const parsed = new Date(value)
    if(isNaN(parsed)) return null
    return parsed.toISOString().split('T')[0]
  }catch(e){
    return null
  }
}

function taskMatchesDay(task, day){
  if(!task || !day) return false
  // support multiple possible date fields (task vs plan)
  const raw = task.studyDate || task.date || task.due || task.dueDate || task.targetDate || ''
  const taskYMD = normalizeDate(raw)
  const dayYMD = `${String(day.year).padStart(4,'0')}-${String(day.month).padStart(2,'0')}-${String(day.num).padStart(2,'0')}`
  return taskYMD === dayYMD
}

export default function CalendarView({tasks = [], plans = [], month=2, year=2026, onPlanUpdated = ()=>{}, onPlanDeleted = ()=>{}}){
  const combined = [...(tasks || []), ...(plans || [])].map(item => {
    // attach handlers so DayCell/PlanItem can call them
    if(item && item.studyDate){
      return { ...item, onUpdated: onPlanUpdated, onDeleted: onPlanDeleted }
    }
    return item
  })
  console.log('CALENDAR ITEMS:', combined)
  const days = generateMonthGrid(month, year)
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December']

  // Debug: log task mappings
  useEffect(() => {
    const mapping = {}
    days.forEach(day => {
      if(day){
        const dayKey = `${day.year}-${String(day.month).padStart(2,'0')}-${String(day.num).padStart(2,'0')}`
        const dayTasks = combined.filter(t => taskMatchesDay(t, day))
        if(dayTasks.length > 0){
          mapping[dayKey] = dayTasks.map(t => t.title)
        }
      }
    })
    console.log('[Calendar Debug]', mapping)
  }, [combined, days])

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
          <DayCell key={idx} day={day} tasks={day ? combined.filter(t => taskMatchesDay(t, day)) : []} />
        ))}
      </div>
    </div>
  )
}
