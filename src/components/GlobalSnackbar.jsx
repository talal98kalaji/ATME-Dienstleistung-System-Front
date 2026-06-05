import { useDispatch, useSelector } from 'react-redux'
import { Snackbar, Alert } from '@mui/material'
import { hideSnackbar } from '../features/ui/uiSlice'

// App-wide toast. Dispatch showSnackbar / notifyError / notifySuccess anywhere.
export default function GlobalSnackbar() {
  const dispatch = useDispatch()
  const { open, message, severity } = useSelector((s) => s.ui.snackbar)

  const handleClose = (_event, reason) => {
    if (reason === 'clickaway') return
    dispatch(hideSnackbar())
  }

  return (
    <Snackbar
      open={open}
      autoHideDuration={5000}
      onClose={handleClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Alert
        onClose={handleClose}
        severity={severity}
        variant="filled"
        sx={{ width: '100%' }}
      >
        {message}
      </Alert>
    </Snackbar>
  )
}
