import React, { useState } from 'react'

function toISODate(value){
  if(!value) return ''
  const d = new Date(value)
  if(isNaN(d)) return value
  return d.toISOString().split('T')[0]
}

export default function PlanItem({plan, index=0, onUpdated = ()=>{}, onDeleted = ()=>{}}){
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(plan.title || '')
  const [description, setDescription] = useState(plan.description || '')
  const [studyDate, setStudyDate] = useState(toISODate(plan.studyDate || plan.date))
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function save(){
    setError('')
    if(!title || !studyDate){ setError('Title and date required'); return }
    setLoading(true)
    try{
      const token = localStorage.getItem('token')
      const res = await fetch(`http://localhost:4000/api/monthly/${plan._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ title, description, studyDate })
      })
      const data = await res.json()
      if(!res.ok) throw new Error(data.msg || 'Update failed')
      onUpdated(data)
      setEditing(false)
    }catch(err){ console.error(err); setError(err.message || 'Error') }
    finally{ setLoading(false) }
  }

  async function remove(){
    if(!window.confirm('Delete this study plan?')) return
    try{
      const token = localStorage.getItem('token')
      const res = await fetch(`http://localhost:4000/api/monthly/${plan._id}`, {
        method: 'DELETE',
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        }
      })
      const data = await res.json()
      if(!res.ok) throw new Error(data.msg || 'Delete failed')
      onDeleted(plan._id)
    }catch(err){ console.error(err); alert(err.message || 'Delete error') }
  }

  if(editing){
    return (
      <div className="p-2 rounded bg-white/60 border space-y-2">
        <input className="w-full p-1 border rounded" value={title} onChange={e=>setTitle(e.target.value)} />
        <input type="date" className="w-full p-1 border rounded" value={studyDate} onChange={e=>setStudyDate(e.target.value)} />
        <input className="w-full p-1 border rounded" value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description (optional)" />
        {error && <div className="text-xs text-red-500">{error}</div>}
        <div className="flex gap-2 justify-end">
          <button type="button" className="px-2 py-1 rounded border" onClick={()=>setEditing(false)} disabled={loading}>Cancel</button>
          <button type="button" className="px-2 py-1 rounded bg-indigo-600 text-white" onClick={save} disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-2 rounded bg-white/60 border flex items-center justify-between">
      <div className="flex-1">
        <div className="text-sm font-medium">{plan.title}</div>
        <div className="text-xs text-gray-500">{toISODate(plan.studyDate || plan.date)}</div>
      </div>
      <div className="flex gap-2">
        <button className="text-xs px-2 py-1 border rounded" onClick={()=>setEditing(true)}>Edit</button>
        <button className="text-xs px-2 py-1 border rounded text-red-600" onClick={remove}>Delete</button>
      </div>
    </div>
  )
}
