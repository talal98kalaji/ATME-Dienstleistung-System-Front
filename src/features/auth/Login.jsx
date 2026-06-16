import { useState } from 'react'
import { useNavigate, useLocation, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
  Alert,
} from '@mui/material'
import { LockOutlined, Visibility, VisibilityOff } from '@mui/icons-material'
import { useLoginMutation } from './authApi'
import {
  setCredentials,
  updateUser,
  selectIsAuthenticated,
} from './authSlice'
import { getErrorMessage } from '../../utils/errors'

export default function Login() {
  const { t } = useTranslation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const [login, { isLoading }] = useLoginMutation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const isAuthed = useSelector(selectIsAuthenticated)

  const from = location.state?.from?.pathname || '/'

  // Already signed in -> skip the form.
  if (isAuthed) return <Navigate to={from} replace />

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrorMsg('')
    try {
      const data = await login({ username, password }).unwrap()
      dispatch(setCredentials(data))

      // Best-effort: the login payload lacks `level` and `is_staff`, which some
      // role gating needs. Pull them from the employee detail endpoint.
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/accounts/employees/${data.user.id}/`,
          { headers: { Authorization: `Bearer ${data.access}` } },
        )
        if (res.ok) {
          const detail = await res.json()
          dispatch(
            updateUser({ level: detail.level, is_staff: detail.is_staff }),
          )
        }
      } catch {
        /* enrichment is optional — ignore failures */
      }

      navigate(from, { replace: true })
    } catch (err) {
      setErrorMsg(getErrorMessage(err, t('auth.invalid')))
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100dvh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
        background: 'linear-gradient(135deg, #1565c0 0%, #00897b 100%)',
      }}
    >
      <Paper
        elevation={8}
        sx={{ width: '100%', maxWidth: 420, p: { xs: 3, sm: 4 }, borderRadius: 3 }}
      >
        <Stack spacing={2} alignItems="center" sx={{ mb: 2 }}>
          <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
            <LockOutlined />
          </Avatar>
          <Box textAlign="center">
            <Typography variant="h5">{t('auth.title')}</Typography>
            <Typography variant="body2" color="text.secondary">
              {t('auth.subtitle')}
            </Typography>
          </Box>
        </Stack>

        {errorMsg && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setErrorMsg('')}>
            {errorMsg}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Stack spacing={2}>
            <TextField
              label={t('auth.username')}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoFocus
              fullWidth
              required
              autoComplete="username"
            />
            <TextField
              label={t('auth.password')}
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
              required
              autoComplete="current-password"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword((v) => !v)}
                      edge="end"
                      aria-label={t('auth.togglePassword')}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={isLoading || !username || !password}
              startIcon={
                isLoading ? <CircularProgress size={18} color="inherit" /> : null
              }
            >
              {isLoading ? t('auth.signingIn') : t('auth.signIn')}
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Box>
  )
}
