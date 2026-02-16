import React, { useState } from 'react'

export default function AddMonthlyPlan({ onCreated = ()=>{} }){
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [studyDate, setStudyDate] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e){
    e.preventDefault()
    setError('')
    if(!title || !studyDate){ setError('Title and date are required'); return }
    setLoading(true)
    try{
      const token = localStorage.getItem('token')
      const res = await fetch('http://localhost:4000/api/monthly', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ title, description, studyDate })
      })
      const data = await res.json()
      if(!res.ok) throw new Error(data.msg || 'Failed to create')
      setTitle('')
      setDescription('')
      setStudyDate('')
      onCreated(data)
    }catch(err){
      console.error(err)
      setError(err.message || 'Error')
    }finally{ setLoading(false) }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4 p-4 rounded-md uix-card">
      <div className="flex gap-2">
        <input className="flex-1 p-2 rounded border" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <input type="date" className="p-2 rounded border" value={studyDate} onChange={e=>setStudyDate(e.target.value)} />
      </div>
      <div className="mt-2">
        <input className="w-full p-2 rounded border" placeholder="Description (optional)" value={description} onChange={e=>setDescription(e.target.value)} />
      </div>
      {error && <div className="text-sm text-red-500 mt-2">{error}</div>}
      <div className="mt-3 text-right">
        <button type="submit" className="px-3 py-1 rounded bg-indigo-600 text-white" disabled={loading}>{loading ? 'Saving...' : 'Add Plan'}</button>
      </div>
    </form>
  )
}
