import axios from 'axios'

const userBase = 'http://localhost:8081'
const projectBase = 'http://localhost:8082'
const taskBase = 'http://localhost:8083'

// Create axios instance
const api = axios.create({
  timeout: 10000,
})

// ================= INTERCEPTOR =================
api.interceptors.request.use(
  (config) => {
    try {
      const auth = localStorage.getItem('auth')

      if (auth && config.headers) {
        const parsed = JSON.parse(auth)

        if (parsed?.token) {
          config.headers.Authorization = `Bearer ${parsed.token}`
        }
      }
    } catch (error) {
      console.error('Invalid auth in localStorage')
      localStorage.removeItem('auth') // cleanup bad data
    }

    return config
  },
  (error) => Promise.reject(error)
)

// ================= AUTH =================
export const authApi = {
  login: (payload: any) =>
    api.post(`${userBase}/api/v1/auth/login`, payload),
}

// ================= USERS =================
export const userApi = {
  list: () => api.get(`${userBase}/v1/users`),

  get: (id: string) =>
    api.get(`${userBase}/v1/users/${id}`),

  create: (payload: any) =>
    api.post(`${userBase}/v1/users`, payload),

  resetPassword: (id: string, payload: any) =>
    api.patch(`${userBase}/v1/users/${id}/resetpassword`, payload),
}

// ================= PROJECTS =================
export const projectApi = {
  list: () =>
    api.get(`${projectBase}/projects`),

  get: (id: string) =>
    api.get(`${projectBase}/projects/${id}`),

  create: (payload: any) =>
    api.post(`${projectBase}/projects`, payload),

  addMember: (id: string, payload: any) =>
    api.post(`${projectBase}/projects/${id}/members`, payload),

  removeMember: (id: string, userId: string) =>
    api.delete(`${projectBase}/projects/${id}/members/${userId}`),

  transferOwnership: (id: string, payload: any) =>
    api.post(`${projectBase}/projects/${id}/transfer_ownership`, payload),

  getRole: (id: string) =>
    api.get(`${projectBase}/projects/${id}/role`),
}

// ================= TASKS =================
export const taskApi = {
  list: (projectId: string) =>
    api.get(`${taskBase}/tasks`, {
      params: { projectId },
    }),

  get: (taskId: string, projectId: string) =>
    api.get(`${taskBase}/tasks/${taskId}`, {
      params: { projectId },
    }),

  create: (payload: any) =>
    api.post(`${taskBase}/tasks`, payload),

  updateStatus: (taskId: string, payload: any) =>
    api.patch(`${taskBase}/tasks/${taskId}/status`, payload),

  del: (taskId: string, projectId: string) =>
    api.delete(`${taskBase}/tasks/${taskId}`, {
      data: { projectId },
    }),

  assign: (projectId: string, taskId: string, payload: any) =>
    api.patch(
      `${taskBase}/tasks/projects/${projectId}/tasks/${taskId}/assign`,
      payload
    ),

  comments: {
    add: (taskId: string, projectId: string, payload: any) =>
      api.post(`${taskBase}/tasks/${taskId}/comments`, payload, {
        params: { projectId },
      }),

    list: (taskId: string, projectId: string) =>
      api.get(`${taskBase}/tasks/${taskId}/comments`, {
        params: { projectId },
      }),

    del: (taskId: string, commentId: string, projectId: string) =>
      api.delete(
        `${taskBase}/tasks/${taskId}/comments/${commentId}`,
        {
          data: { projectId },
        }
      ),
  },
}