import React, { useEffect, useState } from 'react'
import { projectApi } from '../api'
import { Link } from 'react-router-dom'

type Project = { id: string; name: string; description?: string }

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const auth = localStorage.getItem('auth')

    if (!auth) {
      console.log("No token, skipping API call")
      setLoading(false)
      return
    }

    load()
  }, [])

  async function load() {
    try {
      setLoading(true)
      const res = await projectApi.list()
      setProjects(res.data || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function create(e: React.FormEvent) {
    e.preventDefault()
    try {
      await projectApi.create({ name, description: desc })
      setName('')
      setDesc('')
      load()
    } catch (err) {
      console.error(err)
    }
  }

  if (loading) return <p>Loading projects...</p>

  return (
    <div>
      <h2>Projects</h2>

      <form onSubmit={create}>
        <input value={name} onChange={(e) => setName(e.target.value)} />
        <input value={desc} onChange={(e) => setDesc(e.target.value)} />
        <button type="submit">Create</button>
      </form>

      {projects.length === 0 ? (
        <p>No projects found</p>
      ) : (
        <ul>
          {projects.map((p) => (
            <li key={p.id}>
              <Link to={`/projects/${p.id}`}>{p.name}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}