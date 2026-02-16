import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ProfilePage(){
  const navigate = useNavigate()
  useEffect(()=>{ navigate('/profile') }, [navigate])
  return null
}
