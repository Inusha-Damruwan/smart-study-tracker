import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AddTask(){
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('tasks')
  const [due, setDue] = useState('')
  const [status, setStatus] = useState('Pending')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e){
    e.preventDefault()
    setError('')
    setSaving(true)
    const token = localStorage.getItem('token')
    const body = { title, category, due, status }
    try{
      const res = await fetch('http://localhost:4000/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify(body)
      })
      const data = await res.json()
      console.log('POST /api/tasks response', res.status, data)
      if(!res.ok){ setError(data.msg || 'Failed to create task'); setSaving(false); return }
      // navigate back to tasks and request a refetch
      setSaving(false)
      navigate('/tasks', { state: { refetch: Date.now() } })
    }catch(err){
      console.error(err)
      setError('Network error')
      setSaving(false)
    }
  }

  return (
    <div className="p-6">
      <div className="p-6 rounded-lg uix-card max-w-2xl">
        <div className="text-sm text-[var(--uix-muted)]">Create</div>
        <div className="text-2xl font-semibold mb-4">Add New Task</div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-[var(--uix-muted)]">Title</label>
            <input value={title} onChange={e=>setTitle(e.target.value)} className="w-full mt-2 p-3 rounded-lg bg-white/6 outline-none" placeholder="Task title" />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm text-[var(--uix-muted)]">Category</label>
              <select value={category} onChange={e=>setCategory(e.target.value)} className="w-full mt-2 p-3 rounded-lg bg-white/6">
                <option value="tasks">Tasks</option>
                <option value="goals">Academic Goals</option>
                <option value="monthly">Monthly Plan</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-[var(--uix-muted)]">Due Date</label>
              <input type="date" value={due} onChange={e=>setDue(e.target.value)} className="w-full mt-2 p-3 rounded-lg bg-white/6" />
            </div>

            <div>
              <label className="text-sm text-[var(--uix-muted)]">Status</label>
              <select value={status} onChange={e=>setStatus(e.target.value)} className="w-full mt-2 p-3 rounded-lg bg-white/6">
                <option>Pending</option>
                <option>In Progress</option>
                <option>Done</option>
              </select>
            </div>
          </div>

          <div className="pt-4">
            <button type="submit" className="px-4 py-2 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-white font-semibold">Create Task</button>
            <button type="button" onClick={()=>navigate(-1)} className="ml-3 px-4 py-2 rounded-lg bg-white/6">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}
