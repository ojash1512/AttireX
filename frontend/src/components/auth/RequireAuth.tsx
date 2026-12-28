import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import PageLoader from '../common/PageLoader'

export default function RequireAuth({ children }: { children: ReactNode }) {
  const { user, loading } = useAuthStore()
  const location = useLocation()
  if (loading) return <PageLoader />
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />
  return children
}
