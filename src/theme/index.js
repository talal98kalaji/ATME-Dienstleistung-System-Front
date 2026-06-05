import { createTheme } from '@mui/material/styles'

// Build a theme for the given palette mode ('light' | 'dark').
export function getTheme(mode = 'light') {
  const isDark = mode === 'dark'
  return createTheme({
    palette: {
      mode,
      primary: { main: '#1565c0' },
      secondary: { main: '#00897b' },
      background: {
        default: isDark ? '#0f1419' : '#f4f6f8',
        paper: isDark ? '#171e26' : '#ffffff',
      },
    },
    shape: { borderRadius: 10 },
    typography: {
      fontFamily:
        'Inter, "Segoe UI", Roboto, system-ui, "Helvetica Neue", Arial, sans-serif',
      h5: { fontWeight: 700 },
      h6: { fontWeight: 600 },
      button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
      MuiAppBar: {
        defaultProps: { elevation: 0 },
        styleOverrides: { root: { backgroundImage: 'none' } },
      },
      MuiButton: { defaultProps: { disableElevation: true } },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
      MuiCard: {
        defaultProps: { variant: 'outlined' },
        styleOverrides: { root: { borderRadius: 12 } },
      },
    },
  })
}

export default getTheme
