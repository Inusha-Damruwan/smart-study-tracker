import React, { useState, useRef, useEffect } from 'react'

export default function UserMenu({onOpenProfile = ()=>{}, onOpenSettings = ()=>{}, onLogout = ()=>{}, userName = 'User'}){
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(()=>{
    function onDocClick(e){ if(ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', onDocClick)
    return ()=>document.removeEventListener('mousedown', onDocClick)
  },[])

  return (
    <div ref={ref} className="relative overflow-visible">
      <button onClick={()=>setOpen(v=>!v)} className="flex items-center gap-2 bg-white/6 p-1 rounded-full">
        <div className="w-9 h-9 rounded-full uix-avatar flex items-center justify-center">IN</div>
        <div className="text-sm">{userName}</div>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white/5 rounded-lg shadow-lg ring-1 ring-white/10 backdrop-blur-sm z-50 overflow-visible">
          <div className="p-3">
            <div className="text-sm font-semibold">{userName}</div>
            <div className="text-xs text-[var(--uix-muted)]">inusha@example.com</div>
          </div>
          <div className="border-t border-white/6" />
          <button className="w-full text-left px-3 py-2 hover:bg-white/8" onClick={()=>{onOpenProfile(); setOpen(false)}}>Profile</button>
          <button className="w-full text-left px-3 py-2 hover:bg-white/8" onClick={()=>{onOpenSettings(); setOpen(false)}}>Settings</button>
          <div className="border-t border-white/6" />
          <button className="w-full text-left px-3 py-2 text-red-400 hover:bg-white/8" onClick={()=>{onLogout(); setOpen(false)}}>Logout</button>
        </div>
      )}
    </div>
  )
}
