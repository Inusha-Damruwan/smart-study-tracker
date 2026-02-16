import React, { useEffect, useState } from 'react'
import { tasks as allTasks } from '../data/tasks'
import { useNavigate } from 'react-router-dom'

export default function AcademicGoals(){
  const navigate = useNavigate()
  const goalTasks = allTasks.filter(t => t.category === 'goals')

  const [goals, setGoals] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editing, setEditing] = useState({ title: '', description: '', due: '', progress: 0 })

  const token = localStorage.getItem('token')

  useEffect(()=>{
    fetchGoals()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function fetchGoals(){
    setLoading(true)
    setError('')
    try{
      const res = await fetch('http://localhost:4000/api/goals', {
        headers: { Authorization: token ? `Bearer ${token}` : '' }
      })
      const data = await res.json()
      if(!res.ok){ setError(data.msg || 'Failed to load goals'); setGoals([]) }
      else setGoals(data)
    }catch(err){
      setError('Network error')
      setGoals([])
    }finally{ setLoading(false) }
  }

  function startEdit(g){
    setEditingId(g._id || g.id)
    setEditing({ title: g.title || '', description: g.description || '', due: g.due || '', progress: g.progress || 0 })
  }

  function cancelEdit(){ setEditingId(null); setEditing({ title: '', description: '', due: '', progress: 0 }) }

  async function saveEdit(id){
    setError('')
    try{
      const res = await fetch(`http://localhost:4000/api/goals/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: token ? `Bearer ${token}` : '' },
        body: JSON.stringify(editing)
      })
      const data = await res.json()
      if(!res.ok){ setError(data.msg || 'Failed to update'); return }
      // update UI
      setGoals(gs => gs.map(g => ( (g._id === id || g.id === id) ? data : g )) )
      cancelEdit()
    }catch(err){ setError('Network error') }
  }

  async function deleteGoal(id){
    const ok = window.confirm('Delete this goal?')
    if(!ok) return
    setError('')
    try{
      const res = await fetch(`http://localhost:4000/api/goals/${id}`, {
        method: 'DELETE',
        headers: { Authorization: token ? `Bearer ${token}` : '' }
      })
      if(!res.ok){ const data = await res.json(); setError(data.msg || 'Delete failed'); return }
      setGoals(gs => gs.filter(g => !(g._id === id || g.id === id)))
    }catch(err){ setError('Network error') }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-500">Academic</div>
          <div className="text-xl font-semibold">Goals</div>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-3 py-2 rounded-lg bg-white/6">Import</button>
          <button onClick={()=>navigate('/goals/new')} className="px-3 py-2 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-white">+ New Goal</button>
        </div>
      </div>

      {error && <div className="text-sm text-red-400">{error}</div>}
      {loading && <div className="text-sm text-[var(--uix-muted)]">Loading...</div>}

      <div className="grid grid-cols-3 gap-4">
        {goals.map(g => {
          const id = g._id || g.id
          const isEditing = editingId === id
          return (
            <div key={id} className="p-4 rounded-lg uix-card uix-raise flex flex-col h-full min-h-[220px]">
              {isEditing ? (
                <div className="space-y-3">
                  <input className="w-full p-2 rounded bg-white/5" value={editing.title} onChange={e=>setEditing(e=>({...e, title: e.target.value}))} />
                  <textarea className="w-full p-2 rounded bg-white/5" value={editing.description} onChange={e=>setEditing(ed=>({...ed, description: e.target.value}))} />
                  <div className="flex gap-2">
                    <input type="date" className="p-2 rounded bg-white/5" value={editing.due} onChange={e=>setEditing(ed=>({...ed, due: e.target.value}))} />
                    <input type="number" min={0} max={100} className="p-2 rounded bg-white/5 w-24" value={editing.progress} onChange={e=>setEditing(ed=>({...ed, progress: Number(e.target.value)}))} />
                  </div>
                  <div className="flex gap-2">
                    <button onClick={()=>saveEdit(id)} className="px-3 py-2 rounded bg-gradient-to-br from-indigo-500 to-purple-500 text-white">Save</button>
                    <button onClick={cancelEdit} className="px-3 py-2 rounded bg-white/6">Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between">
                    <div className="text-sm font-medium">{g.title}</div>
                    <div className="text-xs text-gray-500">Due {g.due}</div>
                  </div>
                  <div className="mt-4">
                    <div className="w-full bg-white/6 rounded-full h-2 overflow-hidden">
                      <div className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" style={{width: `${g.progress || 0}%`}} />
                    </div>
                    <div className="text-xs text-gray-400 mt-2">{g.progress || 0}% complete</div>
                  </div>
                  <div className="mt-auto flex items-center gap-2 text-sm text-gray-500 flex-nowrap whitespace-nowrap overflow-x-auto">
                    <div className="px-2 py-1 rounded bg-white/5 whitespace-nowrap flex-shrink-0">Schedule</div>
                    <div className="px-2 py-1 rounded bg-white/5 whitespace-nowrap flex-shrink-0">Resources</div>
                    <div className="px-2 py-1 rounded bg-white/5 whitespace-nowrap flex-shrink-0">Notes</div>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button onClick={()=>startEdit(g)} className="px-3 py-1 rounded bg-white/6">Edit</button>
                    <button onClick={()=>deleteGoal(id)} className="px-3 py-1 rounded bg-red-400 text-white">Delete</button>
                  </div>
                </>
              )}
              <div className="mt-2 border-t-[0.5px] border-white/6" />
            </div>
          )
        })}
      </div>

      {goalTasks.length > 0 && (
        <div>
          <div className="text-sm text-gray-500 mt-2">Related Tasks</div>
          <div className="mt-2 space-y-2">
            {goalTasks.map(t => (
              <div key={t.id} className="p-3 rounded-lg uix-card">{t.title} — <span className="text-xs text-gray-400">{t.group}</span></div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
