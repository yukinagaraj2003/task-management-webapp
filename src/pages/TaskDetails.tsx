import React, { useEffect, useState } from 'react'
import { taskApi } from '../api'
import { useParams } from 'react-router-dom'

export default function TaskDetails() {

  const { projectId, taskId } = useParams()

  const [task, setTask] = useState<any>(null)
  const [comments, setComments] = useState<any[]>([])
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!projectId || !taskId) return
    fetchData()
  }, [projectId, taskId])

  const fetchData = async () => {
    try {
      setLoading(true)

      const taskRes = await taskApi.get(taskId!, projectId!)
      setTask(taskRes.data)

      const commentRes = await taskApi.comments.list(taskId!, projectId!)

      console.log("COMMENTS API RESPONSE:", commentRes.data)

      setComments(Array.isArray(commentRes.data) ? commentRes.data : [])

    } catch (err) {
      console.error("LOAD ERROR:", err)
      setComments([])
    } finally {
      setLoading(false)
    }
  }

  const addComment = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!text.trim()) return
    if (!taskId || !projectId) return

    try {
      await taskApi.comments.add(taskId, projectId, {
        comment: text
      })

      setText('')
      fetchData()

    } catch (err) {
      console.error("ADD COMMENT ERROR:", err)
    }
  }

  const deleteComment = async (commentId: string) => {
    if (!taskId || !projectId) return

    try {
      await taskApi.comments.del(taskId, commentId, projectId)
      fetchData()
    } catch (err) {
      console.error("DELETE ERROR:", err)
    }
  }

  if (loading) return <p>Loading task...</p>
  if (!task) return <p>No task found</p>

  return (
    <div>

      <h2>{task.title}</h2>
      <p>{task.description}</p>

      <hr />

      <h3>Comments</h3>

      <form onSubmit={addComment}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {comments.length === 0 ? (
        <p>No comments available</p>
      ) : (
        comments.map((c: any) => (
          <div key={c.id}>
            <p>{c.comment}</p>
            <small>{c.commentedBy}</small>
            <button onClick={() => deleteComment(c.id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  )
}