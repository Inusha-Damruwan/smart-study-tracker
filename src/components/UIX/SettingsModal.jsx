import React from 'react'

export default function SettingsModal({onClose = ()=>{}, onToggleTheme = ()=>{}}){
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full max-w-md p-6 rounded-lg uix-card text-[var(--uix-text)]">
        <div className="flex items-center justify-between mb-4">
          <div className="text-lg font-semibold">Settings</div>
          <button onClick={onClose} className="px-2 py-1 rounded hover:bg-white/6">✕</button>
        </div>
        <div className="space-y-4">
          <div>
            <div className="text-sm font-medium">Appearance</div>
            <div className="text-sm text-[var(--uix-muted)]">Switch between light and dark themes</div>
            <div className="mt-2">
              <button onClick={onToggleTheme} className="px-3 py-2 rounded bg-white/6">Toggle Theme</button>
            </div>
          </div>
          <div>
            <div className="text-sm font-medium">Account</div>
            <div className="text-sm text-[var(--uix-muted)]">Manage account preferences</div>
          </div>
        </div>
      </div>
    </div>
  )
}
