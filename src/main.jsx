import React, { useMemo } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider, useSelector } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider, CssBaseline } from '@mui/material'
import { store } from './app/store'
import { getTheme } from './theme'
import App from './App'
import './i18n'
// Self-hosted fonts (GDPR-friendly — no external Google Fonts request).
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/montserrat/600.css'
import '@fontsource/montserrat/700.css'
import '@fontsource/montserrat/800.css'
import './index.css'

// Reads the palette mode from the ui slice so the dark-mode toggle works.
function ThemedApp() {
  const mode = useSelector((s) => s.ui.mode)
  const theme = useMemo(() => getTheme(mode), [mode])
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  )
}

// Guard against creating a second React root on the same container when the
// entry module is re-executed (HMR / preview re-injection).
const container = document.getElementById('root')
const root = (window.__atmeRoot ??= createRoot(container))

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemedApp />
    </Provider>
  </React.StrictMode>,
)
