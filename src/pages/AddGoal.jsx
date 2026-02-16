import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AddGoal(){
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [due, setDue] = useState('')
  const [progress, setProgress] = useState(0)
  const [category, setCategory] = useState('Exams')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e){
    e.preventDefault()
    setError('')
    setSaving(true)
    const token = localStorage.getItem('token')
    const body = { title: title || 'Untitled Goal', description, due, progress: Number(progress), category }
    try{
      const res = await fetch('http://localhost:4000/api/goals', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify(body)
      })
      const data = await res.json()
      if(!res.ok){
        setError(data.msg || 'Failed to create goal')
        setSaving(false)
        return
      }
      // clear form
      setTitle('')
      setDescription('')
      setDue('')
      setProgress(0)
      setCategory('Exams')
      setSaving(false)
      // navigate back to goals list; AcademicGoals will refetch on mount
      navigate('/goals')
    }catch(err){
      setError('Network error')
      setSaving(false)
    }
  }

  return (
    <div className="p-6">
      <div className="p-6 rounded-lg uix-card max-w-2xl">
        <div className="text-sm text-[var(--uix-muted)]">Create</div>
        <div className="text-2xl font-semibold mb-4">New Goal</div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-[var(--uix-muted)]">Goal Title</label>
            <input value={title} onChange={e=>setTitle(e.target.value)} className="w-full mt-2 p-3 rounded-lg bg-white/6 outline-none" placeholder="Title" />
          </div>

          <div>
            <label className="text-sm text-[var(--uix-muted)]">Description</label>
            <textarea value={description} onChange={e=>setDescription(e.target.value)} className="w-full mt-2 p-3 rounded-lg bg-white/6 outline-none" rows={4} placeholder="Optional description" />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm text-[var(--uix-muted)]">Due Date</label>
              <input type="date" value={due} onChange={e=>setDue(e.target.value)} className="w-full mt-2 p-3 rounded-lg bg-white/6" />
            </div>

            <div>
              <label className="text-sm text-[var(--uix-muted)]">Progress %</label>
              <input type="number" min={0} max={100} value={progress} onChange={e=>setProgress(e.target.value)} className="w-full mt-2 p-3 rounded-lg bg-white/6" />
            </div>

            <div>
              <label className="text-sm text-[var(--uix-muted)]">Category</label>
              <select value={category} onChange={e=>setCategory(e.target.value)} className="w-full mt-2 p-3 rounded-lg bg-white/6">
                <option>Exams</option>
                <option>Projects</option>
                <option>Research</option>
                <option>Personal</option>
              </select>
            </div>
          </div>

          <div className="pt-4">
            <button type="submit" className="px-4 py-2 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-white font-semibold">Save Goal</button>
            <button type="button" onClick={()=>navigate(-1)} className="ml-3 px-4 py-2 rounded-lg bg-white/6">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}
