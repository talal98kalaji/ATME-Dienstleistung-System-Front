import { Routes, Route } from 'react-router-dom'
import Login from './features/auth/Login'
import ProtectedRoute from './components/ProtectedRoute'
import AppLayout from './components/layout/AppLayout'
import Dashboard from './pages/Dashboard'
import Placeholder from './pages/Placeholder'
import NotFound from './pages/NotFound'
import GlobalSnackbar from './components/GlobalSnackbar'

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Authenticated app shell */}
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Dashboard />} />
          <Route path="/employees" element={<Placeholder title="Employees" step={3} />} />
          <Route path="/customers" element={<Placeholder title="Customers" step={4} />} />
          <Route path="/projects" element={<Placeholder title="Projects" step={5} />} />
          <Route path="/operations" element={<Placeholder title="Operations" step={6} />} />
          <Route path="/chat" element={<Placeholder title="Chat" step={7} />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>

      <GlobalSnackbar />
    </>
  )
}
