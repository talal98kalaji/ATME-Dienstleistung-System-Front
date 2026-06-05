import { createSlice } from '@reduxjs/toolkit'

const MODE_KEY = 'atme_mode'

const initialState = {
  mode: localStorage.getItem(MODE_KEY) === 'dark' ? 'dark' : 'light',
  snackbar: { open: false, message: '', severity: 'info' },
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleMode: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light'
      try {
        localStorage.setItem(MODE_KEY, state.mode)
      } catch {
        /* ignore */
      }
    },
    showSnackbar: (state, action) => {
      const { message, severity = 'info' } = action.payload
      state.snackbar = { open: true, message, severity }
    },
    hideSnackbar: (state) => {
      state.snackbar.open = false
    },
  },
})

export const { toggleMode, showSnackbar, hideSnackbar } = uiSlice.actions
export default uiSlice.reducer

// Convenience action creators for common snackbars
export const notifySuccess = (message) =>
  showSnackbar({ message, severity: 'success' })
export const notifyError = (message) =>
  showSnackbar({ message, severity: 'error' })
export const notifyInfo = (message) =>
  showSnackbar({ message, severity: 'info' })
