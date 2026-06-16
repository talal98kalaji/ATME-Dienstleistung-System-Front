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

        {/* Authenticated dashboard */}
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Dashboard />} />
          <Route path="/employees" element={<Placeholder titleKey="modules.employees.label" step={3} />} />
          <Route path="/customers" element={<Placeholder titleKey="modules.customers.label" step={4} />} />
          <Route path="/projects" element={<Placeholder titleKey="modules.projects.label" step={5} />} />
          <Route path="/operations" element={<Placeholder titleKey="modules.operations.label" step={6} />} />
          <Route path="/chat" element={<Placeholder titleKey="modules.chat.label" step={7} />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>

      <GlobalSnackbar />
    </>
  )
}
