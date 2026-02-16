import React, { useEffect, useState } from 'react'
import { tasks as fallbackTasks } from '../data/tasks'
import { useLocation } from 'react-router-dom'

export default function AllTasks(){
  const location = useLocation()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editing, setEditing] = useState({ title: '', description: '', date: '', status: '' })

  const token = localStorage.getItem('token')

  useEffect(()=>{
    fetchTasks()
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
      if(!res.ok){ setError(data.msg || 'Failed to load tasks'); setItems(fallbackTasks) }
      else setItems(data)
    }catch(err){
      console.error(err)
      setError('Network error')
      setItems(fallbackTasks)
    }finally{ setLoading(false) }
  }

  function startEdit(t){
    setEditingId(t._id || t.id)
    setEditing({ title: t.title || '', description: t.description || '', date: t.date || '', status: t.status || '' })
  }

  function cancelEdit(){ setEditingId(null); setEditing({ title: '', description: '', date: '', status: '' }) }

  async function saveEdit(id){
    setError('')
    try{
      const res = await fetch(`http://localhost:4000/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: token ? `Bearer ${token}` : '' },
        body: JSON.stringify(editing)
      })
      const data = await res.json()
      console.log('PUT /api/tasks/:id', res.status, data)
      if(!res.ok){ setError(data.msg || 'Failed to update task'); return }
      setItems(prev => prev.map(p => ((p._id === id || p.id === id) ? data : p)))
      cancelEdit()
    }catch(err){ console.error(err); setError('Network error') }
  }

  async function deleteTask(id){
    const ok = window.confirm('Delete this task?')
    if(!ok) return
    setError('')
    try{
      const res = await fetch(`http://localhost:4000/api/tasks/${id}`, {
        method: 'DELETE',
        headers: { Authorization: token ? `Bearer ${token}` : '' }
      })
      const data = await res.json()
      console.log('DELETE /api/tasks/:id', res.status, data)
      if(!res.ok){ setError(data.msg || 'Failed to delete'); return }
      setItems(prev => prev.filter(p => !(p._id === id || p.id === id)))
    }catch(err){ console.error(err); setError('Network error') }
  }

  return (
    <div className="p-6">
      <div className="p-6 rounded-lg uix-card">
        <div className="text-sm text-[var(--uix-muted)]">Tasks</div>
        <div className="text-2xl font-semibold mb-4">All Tasks</div>
        {error && <div className="text-sm text-red-400">{error}</div>}
        {loading && <div className="text-sm text-[var(--uix-muted)]">Loading...</div>}
        <div className="space-y-3">
          {items.filter(t => t.category === 'tasks').map(t => {
            const id = t._id || t.id
            const isEditing = editingId === id
            return (
              <div key={id} className="p-3 rounded-lg uix-card">
                {isEditing ? (
                  <div className="space-y-2">
                    <input className="w-full p-2 rounded bg-white/5" value={editing.title} onChange={e=>setEditing(ed=>({...ed, title: e.target.value}))} />
                    <input className="w-full p-2 rounded bg-white/5" value={editing.date} onChange={e=>setEditing(ed=>({...ed, date: e.target.value}))} />
                    <textarea className="w-full p-2 rounded bg-white/5" value={editing.description} onChange={e=>setEditing(ed=>({...ed, description: e.target.value}))} />
                    <div className="flex gap-2 mt-2">
                      <button onClick={()=>saveEdit(id)} className="px-3 py-1 rounded bg-gradient-to-br from-indigo-500 to-purple-500 text-white">Save</button>
                      <button onClick={cancelEdit} className="px-3 py-1 rounded bg-white/6">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium">{t.title}</div>
                      <div className="text-xs text-[var(--uix-muted)]">{t.group || t.category} • {t.date || t.due || ''}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-sm text-[var(--uix-muted)]">{t.status}</div>
                      <button onClick={()=>startEdit(t)} className="px-3 py-1 rounded bg-white/6">Edit</button>
                      <button onClick={()=>deleteTask(id)} className="px-3 py-1 rounded bg-red-400 text-white">Delete</button>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
