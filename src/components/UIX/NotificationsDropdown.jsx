import React, { useState, useRef, useEffect } from 'react'
import Portal from './Portal'
import useAnchoredPosition from './useAnchoredPosition'

const DROPDOWN_PX = 384 // Tailwind w-96 == 24rem == 384px

export default function NotificationsDropdown(){
  const [open, setOpen] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const btnRef = useRef(null)
  const wrapperRef = useRef(null)
  const portalRef = useRef(null)
  const coords = useAnchoredPosition(btnRef, open, DROPDOWN_PX)

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null

  useEffect(()=>{
    function onDocClick(e){
      const target = e.target
      if(wrapperRef.current && wrapperRef.current.contains(target)) return
      if(portalRef.current && portalRef.current.contains(target)) return
      setOpen(false)
    }
    document.addEventListener('click', onDocClick)
    return ()=>document.removeEventListener('click', onDocClick)
  },[])

  useEffect(()=>{
    if(!open) return
    let cancelled = false
    async function load(){
      setLoading(true); setError(null)
      try{
        const res = await fetch('http://localhost:4000/api/notifications', { headers: { Authorization: `Bearer ${token}` } })
        const data = await res.json()
        if(res.status === 401){
          localStorage.removeItem('token')
          throw new Error('Unauthorized')
        }
        if(!res.ok) throw new Error(data.msg || 'Failed to load')
        if(cancelled) return
        setNotifications(data.notifications || [])
      }catch(err){
        console.error('Notifications load failed', err)
        if(!cancelled) setError('Unable to load')
      }finally{ if(!cancelled) setLoading(false) }
    }
    load()
    return ()=>{ cancelled = true }
  },[open, token])

  const unreadCount = notifications.filter(n => !n.read).length

  async function markRead(id){
    try{
      const res = await fetch(`http://localhost:4000/api/notifications/${id}/read`, { method: 'PATCH', headers: { Authorization: `Bearer ${token}` } })
      if(res.status === 401){ localStorage.removeItem('token'); return }
      setNotifications(prev => prev.map(n => n._id === id || n.id === id ? { ...n, read: true } : n))
    }catch(err){ console.error('markRead failed', err) }
  }

  return (
    <div ref={wrapperRef} className="relative overflow-visible">
      <button ref={btnRef} onClick={()=>setOpen(v=>!v)} className="relative p-2 rounded hover:bg-white/6" title="Notifications">
        🔔
        {unreadCount > 0 && <span className="absolute -top-1 -right-1 bg-red-400 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{unreadCount}</span>}
      </button>

      {open && coords && (
        <Portal>
          <div ref={portalRef} style={{ position: 'fixed', left: coords.left + 'px', top: coords.top + 'px', width: DROPDOWN_PX + 'px', zIndex: 9999, pointerEvents: 'auto' }}>
            <div className="w-96 max-w-md bg-white/5 rounded-lg shadow-lg ring-1 ring-white/10 backdrop-blur-sm">
              <div className="p-3 border-b border-white/6 font-semibold">Notifications</div>
              <div className="max-h-80 overflow-y-auto">
                {loading && <div className="p-3 text-sm text-[var(--uix-muted)]">Loading…</div>}
                {error && <div className="p-3 text-sm text-red-400">{error}</div>}
                {!loading && !error && notifications.length === 0 && (
                  <div className="p-3 text-sm text-[var(--uix-muted)]">No notifications</div>
                )}
                {!loading && !error && notifications.map(n => (
                  <div key={n._id || n.id} className={`p-3 hover:bg-white/6 text-sm ${n.read ? 'opacity-70' : 'font-medium'}`}>
                    <div className="text-[var(--uix-text)] whitespace-normal break-words">{n.title || n.body}</div>
                    {n.body && <div className="text-xs text-[var(--uix-muted)] mt-1">{n.body}</div>}
                    <div className="mt-2 flex gap-2">
                      {!n.read && <button onClick={()=>markRead(n._id || n.id)} className="text-xs text-indigo-400 hover:underline">Mark read</button>}
                      <button onClick={()=>{ /* placeholder for navigation */ }} className="text-xs text-[var(--uix-muted)]">View</button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/6">
                <button className="w-full text-left px-3 py-2 hover:bg-white/8">View all</button>
              </div>
            </div>
          </div>
        </Portal>
      )}
    </div>
  )
}
