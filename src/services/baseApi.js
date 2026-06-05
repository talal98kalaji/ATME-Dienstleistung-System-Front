import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { logout } from '../features/auth/authSlice'

// Shared base query: injects the JWT access token from the auth slice.
const rawBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.accessToken
    if (token) headers.set('Authorization', `Bearer ${token}`)
    return headers
  },
})

// Wrapper that handles 401s. There is no token-refresh endpoint exposed yet,
// so on a 401 (anything other than the login attempt itself) we clear the
// session. <ProtectedRoute> then bounces the user back to /login.
const baseQueryWithAuth = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions)
  if (result.error?.status === 401 && api.endpoint !== 'login') {
    api.dispatch(logout())
  }
  return result
}

// Single API slice. Each domain (employees, customers, ...) injects its own
// endpoints into this slice via baseApi.injectEndpoints(), so there is one
// reducer + one middleware to register.
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithAuth,
  tagTypes: [
    'Employee',
    'Customer',
    'Project',
    'Task',
    'Site',
    'Assignment',
    'MyAssignment',
    'Conversation',
    'Message',
  ],
  endpoints: () => ({}),
})
