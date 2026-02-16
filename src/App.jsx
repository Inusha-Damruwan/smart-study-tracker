import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/UIX/Layout'
import ProtectedRoute from './components/UIX/ProtectedRoute'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import EditProfile from './pages/EditProfile'
import Settings from './pages/Settings'
import AcademicGoals from './pages/AcademicGoals'
import MonthlyStudyPlan from './pages/MonthlyStudyPlan'
import AddTask from './pages/AddTask'
import AllTasks from './pages/AllTasks'
import TodayTasks from './pages/TodayTasks'
import OverdueTasks from './pages/OverdueTasks'
import AddGoal from './pages/AddGoal'
import Login from './pages/Login'
import Register from './pages/Register'

export default function App(){
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="goals" element={<AcademicGoals />} />
          <Route path="goals/new" element={<AddGoal />} />
          <Route path="monthly" element={<MonthlyStudyPlan />} />
          <Route path="tasks/new" element={<AddTask />} />
          <Route path="tasks" element={<AllTasks />} />
          <Route path="tasks/today" element={<TodayTasks />} />
          <Route path="tasks/overdue" element={<OverdueTasks />} />
          <Route path="profile" element={<Profile />} />
          <Route path="profile/edit" element={<EditProfile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </div>
  )
}
