import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { projectApi, taskApi } from '../api'

export default function ProjectDetails() {
  const { id } = useParams()

  const [project, setProject] = useState<any>(null)
  const [tasks, setTasks] = useState<any[]>([])
  const [role, setRole] = useState('')
  const [loading, setLoading] = useState(true)

  const [userId, setUserId] = useState('')
  const [memberRole, setMemberRole] = useState('')
  const [transferUserId, setTransferUserId] = useState('')

  useEffect(() => {
    if (!id) return

    const auth = localStorage.getItem('auth')
    if (!auth) {
      console.log("No token yet, skipping API calls")
      return
    }

    load(id)
  }, [id])

  async function load(pid: string) {
    try {
      setLoading(true)

      const [p, t, r] = await Promise.all([
        projectApi.get(pid),
        taskApi.list(pid),
        projectApi.getRole(pid)
      ])

      setProject(p.data)
      setTasks(t.data || [])
      setRole(r.data)

    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <p>Loading project...</p>
  if (!project) return <p>No project found</p>

  return (
    <div>
      <h2>{project.name}</h2>

      <Link to={`/tasks/${id}`}>Go Tasks</Link>

      <h3>Tasks</h3>

      {tasks.length === 0 ? (
        <p>No tasks</p>
      ) : (
        <ul>
          {tasks.map(t => (
            <li key={t.id}>
              <Link to={`/tasks/${id}/${t.id}`}>
                {t.title}
              </Link>
            </li>
          ))}
        </ul>
      )}

      <hr />

      <h4>Role: {role}</h4>

      <h4>Add Member</h4>
      <input
        placeholder="UserId"
        value={userId}
        onChange={e => setUserId(e.target.value)}
      />
      <input
        placeholder="Role"
        value={memberRole}
        onChange={e => setMemberRole(e.target.value)}
      />
      <button onClick={async () => {
        await projectApi.addMember(id!, { userId, role: memberRole })
        load(id!)
      }}>
        Add
      </button>

      <h4>Remove Member</h4>
      <button onClick={async () => {
        await projectApi.removeMember(id!, userId)
        load(id!)
      }}>
        Remove
      </button>

      <h4>Transfer Ownership</h4>
      <input
        placeholder="New Owner"
        value={transferUserId}
        onChange={e => setTransferUserId(e.target.value)}
      />
      <button onClick={async () => {
        await projectApi.transferOwnership(id!, { userId: transferUserId })
        load(id!)
      }}>
        Transfer
      </button>
    </div>
  )
}