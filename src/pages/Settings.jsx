import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function loadSettings(){
  const defaults = { theme: 'light', notifications: true }
  try{
    const raw = localStorage.getItem('settings')
    if(!raw) return defaults
    const parsed = JSON.parse(raw)
    if(!parsed || typeof parsed !== 'object') return defaults
    return {
      theme: parsed.theme || defaults.theme,
      notifications: typeof parsed.notifications === 'boolean' ? parsed.notifications : defaults.notifications
    }
  }catch(e){
    return defaults
  }
}

export default function Settings(){
  const navigate = useNavigate()
  const [settings, setSettings] = useState(loadSettings())
  const [pw, setPw] = useState('')
  const [pw2, setPw2] = useState('')
  const [pwMsg, setPwMsg] = useState('')

  useEffect(()=>{ localStorage.setItem('settings', JSON.stringify(settings)) }, [settings])

  return (
    <div className="min-h-screen flex items-start justify-center p-8">
      <div className="w-full max-w-2xl p-6 rounded-2xl uix-glass uix-accent-border space-y-4">
        <div>
          <div className="text-lg font-semibold">Settings</div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium">Notifications</div>
            <div className="text-sm text-[var(--uix-muted)]">Enable or disable notifications</div>
          </div>
          <div>
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={settings.notifications} onChange={()=>setSettings(s=>({...s, notifications: !s.notifications}))} />
            </label>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium">Theme</div>
            <div className="text-sm text-[var(--uix-muted)]">Theme preference (placeholder)</div>
          </div>
          <div>
            <button onClick={()=>setSettings(s => ({...s, theme: s.theme === 'dark' ? 'light' : 'dark'}))} className="px-3 py-2 rounded bg-white/6">Toggle Theme ({settings.theme})</button>
          </div>
        </div>

        <div className="p-4 rounded-lg uix-card">
          <div className="text-sm font-medium">Change Password</div>
          <form onSubmit={(e)=>{e.preventDefault(); if(pw && pw===pw2){ setPw(''); setPw2(''); setPwMsg('Password updated (mock)') } else { setPwMsg('Passwords do not match') } }} className="mt-3 space-y-3">
            <div>
              <input type="password" placeholder="New password" value={pw} onChange={e=>setPw(e.target.value)} className="w-full p-2 rounded bg-white/5" />
            </div>
            <div>
              <input type="password" placeholder="Confirm password" value={pw2} onChange={e=>setPw2(e.target.value)} className="w-full p-2 rounded bg-white/5" />
            </div>
            <div className="flex items-center gap-3">
              <button className="px-3 py-2 rounded bg-gradient-to-br from-indigo-500 to-purple-500 text-white">Save</button>
              <div className="text-sm text-[var(--uix-muted)]">{pwMsg}</div>
            </div>
          </form>
        </div>

        <div className="pt-4 border-t border-white/6">
          <button onClick={()=>{ localStorage.removeItem('token'); navigate('/login') }} className="px-4 py-2 rounded bg-red-400 text-white">Logout</button>
        </div>
      </div>
    </div>
  )
}
