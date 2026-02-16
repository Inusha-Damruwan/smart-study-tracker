import React, { useState, useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import Sidebar from './FancySidebar'
import TopBar from './TopBar'

export default function Layout(){
  const [notifCount] = useState(2)
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  const navigate = useNavigate()

  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light')
    localStorage.setItem('theme', theme)
  },[theme])

  useEffect(()=>{
    // Protect nested routes: if no token, redirect to login
    let cancelled = false
    async function check(){
      const token = localStorage.getItem('token')
      if(!token){
        navigate('/login', { replace: true })
        return
      }
      try{
        const res = await fetch('http://localhost:4000/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
        if(res.status === 401){
          localStorage.removeItem('token')
          navigate('/login', { replace: true })
          return
        }
        if(!res.ok){
          navigate('/login', { replace: true })
        }
      }catch(err){
        console.error('Layout auth check failed', err)
        localStorage.removeItem('token')
        if(!cancelled) navigate('/login', { replace: true })
      }
    }
    check()
    return ()=>{ cancelled = true }
  }, [])

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar notifCount={notifCount} onAddClick={()=>navigate('/tasks/new')} onFilterChange={()=>{}} />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
