import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/UIX/Layout'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import EditProfile from './pages/EditProfile'
import Settings from './pages/Settings'
import AcademicGoals from './pages/AcademicGoals'
import MonthlyStudyPlan from './pages/MonthlyStudyPlan'

export default function App(){
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="goals" element={<AcademicGoals />} />
          <Route path="monthly" element={<MonthlyStudyPlan />} />
          <Route path="profile" element={<Profile />} />
          <Route path="profile/edit" element={<EditProfile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </div>
  )
}
