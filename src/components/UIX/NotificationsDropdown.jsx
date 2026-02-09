import React, { useState, useRef, useEffect } from 'react'
import Portal from './Portal'
import useAnchoredPosition from './useAnchoredPosition'

const MOCK = [
  { id:1, text: 'Assignment "Submit Tutorial 01" is due tomorrow', type: 'reminder' },
  { id:2, text: 'Group Discussion updated: venue changed', type: 'update' },
  { id:3, text: 'New comment on "Database Design"', type: 'comment' }
]

const DROPDOWN_PX = 384 // Tailwind w-96 == 24rem == 384px

export default function NotificationsDropdown({count = 0}){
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
      <button ref={btnRef} onClick={()=>setOpen(v=>!v)} className="relative p-2 rounded hover:bg-white/6" title="Notifications">
        🔔
        {count > 0 && <span className="absolute -top-1 -right-1 bg-red-400 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{count}</span>}
      </button>

      {open && coords && (
        <Portal>
          <div style={{ position: 'fixed', left: coords.left + 'px', top: coords.top + 'px', width: DROPDOWN_PX + 'px' }}>
            <div className="w-96 max-w-md bg-white/5 rounded-lg shadow-lg ring-1 ring-white/10 backdrop-blur-sm z-50">
              <div className="p-3 border-b border-white/6 font-semibold">Notifications</div>
              <div className="max-h-80 overflow-y-auto">
                {MOCK.map(n => (
                  <div key={n.id} className="p-3 hover:bg-white/6 text-sm">
                    <div className="text-[var(--uix-text)] whitespace-normal break-words">{n.text}</div>
                    <div className="text-xs text-[var(--uix-muted)] mt-1">{n.type}</div>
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
