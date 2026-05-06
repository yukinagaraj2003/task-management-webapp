import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authApi } from '../api'

function parseJwt(token: string) {
  try {
    const base64Url = token.split('.')[1]
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(base64))
  } catch {
    return null
  }
}

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const navigate = useNavigate()

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    try {
      const res = await authApi.login({ username, password })

      const data = res.data

      const token =
        data?.token ||
        data?.accessToken ||
        data?.jwt

      if (!token) {
        setError('Login succeeded but token not returned from backend')
        return
      }

      const decoded = parseJwt(token)

      console.log('TOKEN:', token)
      console.log('DECODED:', decoded)

      const role =
        data?.role ||
        data?.userRole ||
        decoded?.role ||
        decoded?.roles?.[0] ||
        decoded?.authorities?.[0]

      console.log('ROLE:', role)

      if (!role) {
        setError('Login succeeded but role not returned from backend')
        return
      }

      localStorage.setItem(
        'auth',
        JSON.stringify({
          token,
          role,
        })
      )

      if (role === 'ROLE_SUPER_ADMIN') {
        navigate('/users')
      } else {
        navigate('/projects')
      }

    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
        err?.message ||
        'Login failed'
      )
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: '60px auto' }}>
      <h2>System Login</h2>

      <form onSubmit={submit}>
        <div style={{ marginBottom: 10 }}>
          <label>Username</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: '100%', padding: 8 }}
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: 8 }}
          />
        </div>

        <button type="submit" style={{ width: '100%', padding: 10 }}>
          Login
        </button>

        {error && (
          <div style={{ color: 'red', marginTop: 10 }}>
            {error}
          </div>
        )}
      </form>
    </div>
  )
}