import React, { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

export default function ProtectedRoute({ children }){
  const [loading, setLoading] = useState(true)
  const [ok, setOk] = useState(false)
  const location = useLocation()

  useEffect(()=>{
    let cancelled = false
    async function verify(){
      const token = localStorage.getItem('token')
      if(!token){
        setLoading(false); setOk(false); return
      }
      try{
        const res = await fetch('http://localhost:4000/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
        if(res.status === 401){
          localStorage.removeItem('token')
          if(!cancelled){ setOk(false); setLoading(false) }
          return
        }
        if(!res.ok){
          if(!cancelled){ setOk(false); setLoading(false) }
          return
        }
        const data = await res.json()
        if(!cancelled){ setOk(true); setLoading(false) }
      }catch(err){
        console.error('ProtectedRoute verify failed', err)
        if(!cancelled){ localStorage.removeItem('token'); setOk(false); setLoading(false) }
      }
    }
    verify()
    return ()=>{ cancelled = true }
  }, [location.pathname])

  if(loading) return <div className="p-6">Checking authentication…</div>
  if(!ok) return <Navigate to="/login" replace />
  return children
}
