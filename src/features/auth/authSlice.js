import { createSlice } from '@reduxjs/toolkit'

const STORAGE_KEY = 'atme_auth'

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function persist(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
      }),
    )
  } catch {
    /* ignore quota / serialization errors */
  }
}

const persisted = loadState()

const initialState = {
  user: persisted?.user ?? null,
  accessToken: persisted?.accessToken ?? null,
  refreshToken: persisted?.refreshToken ?? null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // payload is the raw /accounts/login/ response: { access, refresh, user }
    setCredentials: (state, action) => {
      const { user, access, refresh } = action.payload
      state.user = user
      state.accessToken = access
      state.refreshToken = refresh
      persist(state)
    },
    // merge extra fields onto the current user (e.g. level / is_staff fetched
    // from /accounts/employees/<id>/ after login).
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload }
      persist(state)
    },
    logout: (state) => {
      state.user = null
      state.accessToken = null
      state.refreshToken = null
      try {
        localStorage.removeItem(STORAGE_KEY)
      } catch {
        /* ignore */
      }
    },
  },
})

export const { setCredentials, updateUser, logout } = authSlice.actions
export default authSlice.reducer

// Selectors
export const selectCurrentUser = (state) => state.auth.user
export const selectAccessToken = (state) => state.auth.accessToken
export const selectIsAuthenticated = (state) => Boolean(state.auth.accessToken)
