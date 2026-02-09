import React from 'react'

export default function ProfileModal({onClose = ()=>{}}){
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full max-w-md p-6 rounded-lg uix-card text-[var(--uix-text)]">
        <div className="flex items-center justify-between mb-4">
          <div className="text-lg font-semibold">Profile</div>
          <button onClick={onClose} className="px-2 py-1 rounded hover:bg-white/6">✕</button>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-lg uix-avatar flex items-center justify-center text-xl font-bold">IN</div>
          <div>
            <div className="font-semibold">Inusha</div>
            <div className="text-sm text-[var(--uix-muted)]">inusha@example.com</div>
            <div className="text-sm text-[var(--uix-muted)]">Student • Computer Science</div>
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <div className="text-sm">Member since: 2024</div>
          <div className="text-sm">Tasks completed: 124</div>
        </div>
      </div>
    </div>
  )
}
