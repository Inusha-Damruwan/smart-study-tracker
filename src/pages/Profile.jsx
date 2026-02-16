import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Profile(){
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [editingName, setEditingName] = useState(false)
  const [nameSaving, setNameSaving] = useState(false)
  const [nameError, setNameError] = useState('')
  const [formData, setFormData] = useState({ name: '', email: '', program: '', year: '', studentId: '', advisor: '' })
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(()=>{
    let cancelled = false
    async function load(){
      const token = localStorage.getItem('token')
      if(!token){
        navigate('/login')
        return
      }

      try{
        const res = await fetch('http://localhost:4000/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` }
        })
        const data = await res.json()
        if(!res.ok){
          // invalid token or server error
          localStorage.removeItem('token')
          navigate('/login')
          return
        }
        const u = data.user || data
        if(cancelled) return
        setUser(u)
        setFormData({
          name: u.name || '',
          email: u.email || '',
          program: u.program || '',
          year: u.year || '',
          studentId: u.studentId || '',
          advisor: u.advisor || ''
        })
      }catch(err){
        setError('Failed to load profile')
        localStorage.removeItem('token')
        navigate('/login')
      }finally{
        if(!cancelled) setLoading(false)
      }
    }

    load()
    return ()=>{ cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // If fetch finished but there is no user, redirect to login
  useEffect(()=>{
    if(!loading && !user) navigate('/login')
  }, [loading, user, navigate])

  function handleLogout(){
    localStorage.removeItem('token')
    navigate('/login')
  }

  function handleEdit(){ setEditing(true) }
  
  
  function handleSave(){
    // Only update local state (no localStorage writes)
    setUser(prev => ({ ...(prev || {}), ...formData }))
    setEditing(false)
  }

  function handleCancel(){
    if(user) setFormData({
      name: user.name || '',
      email: user.email || '',
      program: user.program || '',
      year: user.year || '',
      studentId: user.studentId || '',
      advisor: user.advisor || ''
    })
    else setFormData({ name: '', email: '', program: '', year: '', studentId: '', advisor: '' })
    setEditing(false)
  }

  function handleEditName(){
    setNameError('')
    setEditingName(true)
  }

  async function handleSaveName(){
    const newName = (formData.name || '').trim()
    if(newName.length < 3){
      setNameError('Name must be at least 3 characters')
      return
    }

    setNameError('')
    const prevName = user?.name || ''
    // optimistic UI update
    setUser(prev => ({ ...(prev || {}), name: newName }))
    setEditingName(false)
    setNameSaving(true)

    try{
      const token = localStorage.getItem('token')
      const url = 'http://localhost:4000/api/users/me'
      const headers = { 'Content-Type': 'application/json' }
      if(token) headers.Authorization = `Bearer ${token}`

      const res = await fetch(url, {
        method: 'PUT',
        headers,
        body: JSON.stringify({ name: newName })
      })

      if(!res.ok){
        const data = await res.json().catch(()=>({}))
        const msg = data.message || data.msg || `Request failed with status ${res.status}`
        console.error('Failed to update name:', msg)

        // If the route is missing (404), allow frontend-only optimistic update.
        if(res.status === 404){
          setError('Backend route not found; name updated locally')
          return
        }

        // For other errors, revert optimistic update and surface error
        setUser(prev => ({ ...(prev || {}), name: prevName }))
        setFormData(prev => ({ ...(prev || {}), name: prevName }))
        setError(msg)
        return
      }

      // success - sync with server response if available
      const result = await res.json().catch(()=>null)
      if(result && result.user && result.user.name){
        setUser(prev => ({ ...(prev || {}), ...result.user }))
        setFormData(prev => ({ ...(prev || {}), name: result.user.name }))
      }
    }catch(err){
      console.error('Error updating name:', err)
      setError(err.message || 'Failed to update name')
      // network error or unexpected failure - keep optimistic update but inform
    }finally{
      setNameSaving(false)
    }
  }

  function handleCancelName(){
    if(user) setFormData(prev => ({ ...(prev || {}), name: user.name || '' }))
    setNameError('')
    setEditingName(false)
  }

  if(loading) return <div className="p-6">Loading...</div>
  if(!user) return null

  const initials = (user.name || 'U').split(' ').map(s=>s[0]).slice(0,2).join('').toUpperCase()

  return (
    <div className="min-h-screen flex items-start justify-center p-8">
      <div className="w-full max-w-2xl p-6 rounded-2xl uix-glass uix-accent-border space-y-6">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-lg uix-avatar flex items-center justify-center text-2xl font-bold">{initials}</div>
          <div>
            <div className="text-xl font-semibold flex items-start gap-3">
              <div className="flex items-center gap-3">
                {(editing || editingName) ? (
                  <div>
                    <input
                      className="uix-input w-64"
                      value={formData.name}
                      onChange={(e)=>setFormData({...formData, name: e.target.value})}
                      aria-label="Name"
                    />
                    {nameError ? <div className="text-xs text-rose-400 mt-1">{nameError}</div> : null}
                  </div>
                ) : (
                  <div>{user.name}</div>
                )}
              </div>

              {!editing && !editingName ? (
                <button
                  className="text-sm text-[var(--uix-muted)] px-2 py-1 rounded hover:bg-white/6"
                  type="button"
                  onClick={handleEditName}
                >
                  Edit Name
                </button>
              ) : null}

              {editingName ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className={`px-3 py-1 rounded bg-white/6 text-sm ${nameSaving || (formData.name || '').trim().length < 3 ? 'opacity-50 cursor-not-allowed' : ''}`}
                    onClick={handleSaveName}
                    disabled={nameSaving || (formData.name || '').trim().length < 3}
                  >
                    {nameSaving ? 'Saving...' : 'Save'}
                  </button>
                  <button
                    type="button"
                    className="px-3 py-1 rounded bg-white/6 text-sm"
                    onClick={handleCancelName}
                  >
                    Cancel
                  </button>
                </div>
              ) : null}
            </div>

            <div className="text-sm text-[var(--uix-muted)]">
              {editing ? (
                <input
                  className="uix-input w-64"
                  value={formData.email}
                  onChange={(e)=>setFormData({...formData, email: e.target.value})}
                />
              ) : (
                user.email
              )}
            </div>

            <div className="text-sm text-[var(--uix-muted)]">{user.role}</div>

            <div className="mt-4 flex gap-3">
              {!editing ? (
                <button
                  className="px-4 py-2 rounded bg-white/6"
                  onClick={handleEdit}
                >
                  Edit Profile
                </button>
              ) : (
                <>
                  <button
                    className="px-4 py-2 rounded bg-white/6"
                    onClick={handleSave}
                  >
                    Save
                  </button>
                  <button
                    className="px-4 py-2 rounded bg-white/6"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>
                </>
              )}

              <button className="px-4 py-2 rounded bg-white/6" onClick={()=>navigate('/settings')}>
                Settings
              </button>

              <button
                className="px-4 py-2 rounded bg-white/6"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-lg uix-card">
          <div className="text-sm text-[var(--uix-muted)]">Academic Details</div>
          <div className="mt-2 grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs text-[var(--uix-muted)]">Program</div>
              <div className="text-sm">
                {editing ? (
                  <input
                    className="uix-input w-full"
                    value={formData.program || ''}
                    onChange={(e)=>setFormData({...formData, program: e.target.value})}
                    placeholder="Program"
                  />
                ) : (
                  user?.program || 'Not set'
                )}
              </div>
            </div>

            <div>
              <div className="text-xs text-[var(--uix-muted)]">Year</div>
              <div className="text-sm">
                {editing ? (
                  <input
                    className="uix-input w-full"
                    value={formData.year || ''}
                    onChange={(e)=>setFormData({...formData, year: e.target.value})}
                    placeholder="Year"
                  />
                ) : (
                  user?.year || 'Not set'
                )}
              </div>
            </div>

            <div>
              <div className="text-xs text-[var(--uix-muted)]">Student ID</div>
              <div className="text-sm">
                {editing ? (
                  <input
                    className="uix-input w-full"
                    value={formData.studentId || ''}
                    onChange={(e)=>setFormData({...formData, studentId: e.target.value})}
                    placeholder="Student ID"
                  />
                ) : (
                  user?.studentId || 'Not set'
                )}
              </div>
            </div>

            <div>
              <div className="text-xs text-[var(--uix-muted)]">Advisor</div>
              <div className="text-sm">
                {editing ? (
                  <input
                    className="uix-input w-full"
                    value={formData.advisor || ''}
                    onChange={(e)=>setFormData({...formData, advisor: e.target.value})}
                    placeholder="Advisor"
                  />
                ) : (
                  user?.advisor || 'Not set'
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
