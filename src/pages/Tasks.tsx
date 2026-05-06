import React, { useEffect, useState } from 'react'
import { taskApi } from '../api'
import { useParams, Link } from 'react-router-dom'

export default function Tasks() {
  const { projectId } = useParams()
  const [tasks, setTasks] = useState<any[]>([])
  const [title, setTitle] = useState('')

  useEffect(() => {
    if (projectId) load(projectId)
  }, [projectId])

  async function load(pid: string) {
    const res = await taskApi.list(pid)
    setTasks(res.data || [])
  }

  async function create(e: React.FormEvent) {
    e.preventDefault()
    if (!projectId) return

    await taskApi.create({ title, projectId })
    setTitle('')
    load(projectId)
  }

  if (!projectId) {
    return <p>Invalid project</p>
  }

  return (
    <div>

      <h2>Tasks</h2>

      <form onSubmit={create}>
        <input value={title} onChange={e => setTitle(e.target.value)} />
        <button>Create</button>
      </form>

      {tasks.length === 0 ? (
        <p>No tasks</p>
      ) : (
        tasks.map(t => (
          <div key={t.id}>

            <Link to={`/tasks/${projectId}/${t.id}`}>
              {t.title}
            </Link>

            <button onClick={() => taskApi.updateStatus(t.id, { status: "DONE" })}>
              Done
            </button>

            <button onClick={() => taskApi.del(t.id, projectId)}>
              Delete
            </button>

            <button onClick={() => {
              const uid = prompt("User ID")
              if (uid) taskApi.assign(projectId, t.id, { userId: uid })
            }}>
              Assign
            </button>

          </div>
        ))
      )}
    </div>
  )
}