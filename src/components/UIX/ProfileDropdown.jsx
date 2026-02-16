import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Portal from './Portal'
import useAnchoredPosition from './useAnchoredPosition'

const DROPDOWN_PX = 192 // w-48 == 12rem == 192px

export default function ProfileDropdown({ user = null }){
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const btnRef = useRef(null)
  const wrapperRef = useRef(null)
  const portalRef = useRef(null)
  const coords = useAnchoredPosition(btnRef, open, DROPDOWN_PX)
  

  useEffect(()=>{
    function onDocClick(e){
      const target = e.target
      const clickedInsideWrapper = wrapperRef.current && wrapperRef.current.contains(target)
      const clickedInsidePortal = portalRef.current && portalRef.current.contains(target)
      if(!clickedInsideWrapper && !clickedInsidePortal) setOpen(false)
    }
    document.addEventListener('click', onDocClick)
    return ()=>document.removeEventListener('click', onDocClick)
  },[])

  return (
    <div ref={wrapperRef} className="relative overflow-visible">
      <button type="button" ref={btnRef} onClick={()=>setOpen(v=>!v)} className="flex items-center gap-2 bg-white/6 p-1 rounded-full">
        <div className="w-9 h-9 rounded-full uix-avatar flex items-center justify-center">{(user && user.name) ? user.name.split(' ').map(s=>s[0]).slice(0,2).join('').toUpperCase() : 'IN'}</div>
        <div className="text-sm">{user?.name || 'Profile'}</div>
      </button>

      {open && coords && (
        <Portal>
          <div style={{ position: 'fixed', left: coords.left + 'px', top: coords.top + 'px', width: DROPDOWN_PX + 'px', zIndex: 9999, pointerEvents: 'auto' }}>
            <div ref={portalRef} style={{ pointerEvents: 'auto' }} className="w-48 bg-white/5 rounded-lg shadow-lg ring-1 ring-white/10 backdrop-blur-sm overflow-visible">
              <div className="p-3">
                <div className="text-sm font-semibold">{user?.name || 'Profile'}</div>
                <div className="text-xs text-[var(--uix-muted)]">{user?.email || ''}</div>
              </div>
              <div className="border-t border-white/6" />
              <button type="button" onClick={()=>{ setOpen(false); navigate('/profile') }} className="block w-full text-left px-3 py-2 hover:bg-white/8">Profile</button>
              <button type="button" onClick={()=>{ setOpen(false); navigate('/settings') }} className="block w-full text-left px-3 py-2 hover:bg-white/8">Settings</button>
              <div className="border-t border-white/6" />
              <button type="button" onClick={()=>{ localStorage.removeItem('token'); setOpen(false); navigate('/login') }} className="block w-full text-left px-3 py-2 text-red-400 hover:bg-white/8">Logout</button>
            </div>
          </div>
        </Portal>
      )}
    </div>
  )
}
