import React, { useEffect, useState } from 'react'
import { userApi } from '../api'

export default function Users() {
  const [users, setUsers] = useState<any[]>([])
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [resetId, setResetId] = useState('')
  const [newPassword, setNewPassword] = useState('')

  useEffect(() => { load() }, [])

  async function load() {
    const r = await userApi.list()
    setUsers(r.data)
  }

  async function create(e: React.FormEvent) {
    e.preventDefault()
    await userApi.create({ username, email })
    setUsername('')
    setEmail('')
    load()
  }

  return (
    <div>

      <h2>Users</h2>

      <form onSubmit={create}>
        <input value={username} onChange={e => setUsername(e.target.value)} />
        <input value={email} onChange={e => setEmail(e.target.value)} />
        <button>Create</button>
      </form>

      {users.map(u => (
        <div key={u.id}>{u.username}</div>
      ))}

      <hr />

      <h4>Reset Password</h4>

      <input onChange={e => setResetId(e.target.value)} />
      <input onChange={e => setNewPassword(e.target.value)} />

      <button onClick={() =>
        userApi.resetPassword(resetId, {
          oldPassword: "temp",
          newPassword
        })
      }>
        Reset
      </button>

    </div>
  )
}