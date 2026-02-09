import React, { useState } from 'react'
import { tasks } from '../data/tasks'

export default function AddNewTask(){
  const [form, setForm] = useState({ title: '', date: '', group: '', category: 'tasks', color: '#60A5FA', assigneeInitials: 'IN' })

  function update(k,v){ setForm(prev => ({ ...prev, [k]: v })) }
  function submit(e){
    e.preventDefault()
    const id = Math.max(0, ...tasks.map(t=>t.id)) + 1
    const newTask = { id, ...form }
    tasks.push(newTask)
    alert('Task added — demo only')
    setForm({ title: '', date: '', group: '', category: 'tasks', color: '#60A5FA', assigneeInitials: 'IN' })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-sm text-gray-500">Create</div>
          <div className="text-2xl font-semibold">Add New Task</div>
        </div>
      </div>

      <form onSubmit={submit} className="max-w-xl space-y-4">
        <div>
          <label className="text-sm">Title</label>
          <input value={form.title} onChange={e=>update('title', e.target.value)} className="w-full mt-1 p-2 rounded bg-white/6" required />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="text-sm">Date</label>
            <input type="date" value={form.date} onChange={e=>update('date', e.target.value)} className="w-full mt-1 p-2 rounded bg-white/6" />
          </div>
          <div>
            <label className="text-sm">Group</label>
            <input value={form.group} onChange={e=>update('group', e.target.value)} className="w-full mt-1 p-2 rounded bg-white/6" />
          </div>
          <div>
            <label className="text-sm">Category</label>
            <select value={form.category} onChange={e=>update('category', e.target.value)} className="w-full mt-1 p-2 rounded bg-white/6">
              <option value="tasks">Tasks</option>
              <option value="goals">Goals</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm">Color</label>
            <input type="color" value={form.color} onChange={e=>update('color', e.target.value)} className="w-full mt-1 p-1 rounded bg-white/6" />
          </div>
          <div>
            <label className="text-sm">Assignee</label>
            <input value={form.assigneeInitials} onChange={e=>update('assigneeInitials', e.target.value)} className="w-full mt-1 p-2 rounded bg-white/6" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button type="submit" className="px-4 py-2 rounded bg-gradient-to-br from-indigo-500 to-purple-500 text-white">Create Task</button>
          <button type="button" onClick={()=>setForm({ title: '', date: '', group: '', category: 'tasks', color: '#60A5FA', assigneeInitials: 'IN' })} className="px-4 py-2 rounded bg-white/6">Reset</button>
        </div>
      </form>
    </div>
  )
}
