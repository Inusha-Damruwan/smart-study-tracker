import React, { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Portal from './Portal'
import useAnchoredPosition from './useAnchoredPosition'

const DROPDOWN_PX = 192 // w-48 == 12rem == 192px

export default function ProfileDropdown({ userName = 'Inusha' }){
  const [open, setOpen] = useState(false)
  const btnRef = useRef(null)
  const wrapperRef = useRef(null)
  const coords = useAnchoredPosition(btnRef, open, DROPDOWN_PX)
  

  useEffect(()=>{
    function onDocClick(e){ if(wrapperRef.current && !wrapperRef.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', onDocClick)
    return ()=>document.removeEventListener('mousedown', onDocClick)
  },[])

  return (
    <div ref={wrapperRef} className="relative overflow-visible">
      <button ref={btnRef} onClick={()=>setOpen(v=>!v)} className="flex items-center gap-2 bg-white/6 p-1 rounded-full">
        <div className="w-9 h-9 rounded-full uix-avatar flex items-center justify-center">IN</div>
        <div className="text-sm">{userName}</div>
      </button>

      {open && coords && (
        <Portal>
          <div style={{ position: 'fixed', left: coords.left + 'px', top: coords.top + 'px', width: DROPDOWN_PX + 'px' }}>
              <div className="w-48 bg-white/5 rounded-lg shadow-lg ring-1 ring-white/10 backdrop-blur-sm z-50 overflow-visible">
              <div className="p-3">
                <div className="text-sm font-semibold">{userName}</div>
                <div className="text-xs text-[var(--uix-muted)]">inusha@example.com</div>
              </div>
              <div className="border-t border-white/6" />
              <Link to="/profile" onClick={()=>setOpen(false)} className="block w-full text-left px-3 py-2 hover:bg-white/8">Profile</Link>
              <Link to="/settings" onClick={()=>setOpen(false)} className="block w-full text-left px-3 py-2 hover:bg-white/8">Settings</Link>
              <div className="border-t border-white/6" />
              <Link to="/" onClick={()=>{ localStorage.removeItem('user'); setOpen(false) }} className="block w-full text-left px-3 py-2 text-red-400 hover:bg-white/8">Logout</Link>
            </div>
          </div>
        </Portal>
      )}
    </div>
  )
}
