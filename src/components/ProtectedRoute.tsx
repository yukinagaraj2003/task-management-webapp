import { Navigate, Outlet } from 'react-router-dom'

export default function ProtectedRoute() {
  const auth = localStorage.getItem('auth')
  const token = auth ? JSON.parse(auth).token : null

  return token ? <Outlet /> : <Navigate to="/login" />
}