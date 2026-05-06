import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function NavBar() {

  const navigate = useNavigate()

  const auth = JSON.parse(localStorage.getItem('auth') || '{}')
  const role = auth.role
  const isLoggedIn = Boolean(auth.token)

  function logout() {
    localStorage.removeItem('auth')
    navigate('/system-login')
  }

  return (
    <nav style={{ display: 'flex', gap: 12, padding: 12, borderBottom: '1px solid #eee' }}>

      <Link to="/projects">Projects</Link>
      <Link to="/tasks">Tasks</Link>

      {role === 'ROLE_SUPER_ADMIN' && (
        <Link to="/users">Users</Link>
      )}

      {(role === 'ROLE_ADMIN' || role === 'ROLE_MANAGER') && (
        <Link to="/projects">Manage</Link>
      )}

      {isLoggedIn ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <Link to="/system-login">Login</Link>
      )}

    </nav>
  )
}