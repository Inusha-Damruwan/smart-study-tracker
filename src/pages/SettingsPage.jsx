import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function loadSettings(){
  try{ return JSON.parse(localStorage.getItem('settings')) }catch(e){return { theme: 'light' }}
}

export default function SettingsPage(){
  const navigate = useNavigate()
  const [settings, setSettings] = useState(loadSettings())

  useEffect(()=>{ localStorage.setItem('settings', JSON.stringify(settings)) }, [settings])

  return (
    <div className="min-h-screen flex items-start justify-center p-8">
      <div className="w-full max-w-2xl p-6 rounded-2xl uix-glass uix-accent-border space-y-4">
        <div>
          <div className="text-lg font-semibold">Settings</div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium">Theme</div>
            <div className="text-sm text-[var(--uix-muted)]">Choose light or dark appearance</div>
          </div>
          <div>
            <button onClick={()=>setSettings(s => ({...s, theme: s.theme === 'dark' ? 'light' : 'dark'}))} className="px-3 py-2 rounded bg-white/6">Toggle Theme ({settings.theme})</button>
          </div>
        </div>

        <div className="pt-4 border-t border-white/6">
          <button onClick={()=>{ localStorage.removeItem('token'); navigate('/login') }} className="px-4 py-2 rounded bg-red-400 text-white">Logout</button>
        </div>
      </div>
    </div>
  )
}
