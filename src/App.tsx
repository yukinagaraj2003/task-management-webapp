import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

import Login from './pages/Login'
import Projects from './pages/Projects'
import ProjectDetails from './pages/ProjectDetails'
import Tasks from './pages/Tasks'
import TaskDetails from './pages/TaskDetails'
import Users from './pages/Users'

import NavBar from './components/NavBar'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <div>
      <NavBar />

      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>

          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />

          <Route path="/tasks/:projectId" element={<Tasks />} />
          <Route path="/tasks/:projectId/:taskId" element={<TaskDetails />} />

          <Route path="/users" element={<Users />} />

        </Route>

        <Route path="/" element={<Navigate to="/projects" />} />
      </Routes>
    </div>
  )
}