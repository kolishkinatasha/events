import { CssBaseline, ThemeProvider } from '@mui/material'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { useMemo } from 'react'
import { buildTheme } from './providers/theme'
import { useThemeStore } from '@shared/lib/themeStore'
import { ROUTES } from '@shared/config/routes'
import { Header } from '@widgets/header'
import { PosterPage } from '@pages/poster'
import { AdminEventsPage } from '@pages/admin'

export function App() {
  const mode = useThemeStore((s) => s.mode)
  const theme = useMemo(() => buildTheme(mode), [mode])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path={ROUTES.POSTER} element={<PosterPage />} />
          <Route path={ROUTES.ADMIN} element={<AdminEventsPage />} />
          <Route path="*" element={<Navigate to={ROUTES.POSTER} replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
