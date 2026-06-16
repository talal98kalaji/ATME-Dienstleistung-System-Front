import { useSelector } from 'react-redux'
import { Navigate, useLocation } from 'react-router-dom'
import { selectIsAuthenticated, selectCurrentUser } from '../features/auth/authSlice'

// Guards a route subtree. Requires authentication; optionally a role predicate.
//
//   <ProtectedRoute><AppLayout /></ProtectedRoute>
//   <ProtectedRoute check={canManageAccounts}><Employees /></ProtectedRoute>
export default function ProtectedRoute({ children, check }) {
  const isAuthed = useSelector(selectIsAuthenticated)
  const user = useSelector(selectCurrentUser)
  const location = useLocation()

  if (!isAuthed) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  if (check && !check(user)) {
    // Authenticated but not authorised for this route.
    return <Navigate to="/app" replace />
  }
  return children
}
