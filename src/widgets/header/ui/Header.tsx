import {
  AppBar,
  Box,
  Container,
  IconButton,
  Toolbar,
  Tooltip,
  Typography,
  useScrollTrigger,
} from '@mui/material'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import { Link, useLocation } from 'react-router-dom'
import { ROUTES } from '@shared/config/routes'
import { useThemeStore } from '@shared/lib/themeStore'

function NavLink({ to, label, active }: { to: string; label: string; active: boolean }) {
  return (
    <Box
      component={Link}
      to={to}
      sx={{
        textDecoration: 'none',
        fontSize: '0.875rem',
        fontWeight: active ? 600 : 400,
        color: active ? 'text.primary' : 'text.secondary',
        letterSpacing: '-0.1px',
        px: 1.5,
        py: 0.5,
        borderRadius: 2,
        transition: 'color 0.2s',
        '&:hover': { color: 'text.primary' },
      }}
    >
      {label}
    </Box>
  )
}

export function Header() {
  const { pathname } = useLocation()
  const { mode, toggle } = useThemeStore()
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 1 })

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        borderBottom: '1px solid',
        borderColor: scrolled ? 'divider' : 'transparent',
        transition: 'border-color 0.2s',
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: '52px !important', gap: 3 }}>
          <Box
            component={Link}
            to={ROUTES.POSTER}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              textDecoration: 'none',
              color: 'text.primary',
              flexGrow: 1,
            }}
          >
            <Box
              sx={{
                width: 28,
                height: 28,
                borderRadius: 1.5,
                backgroundColor: 'text.primary',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Typography
                sx={{
                  fontSize: '14px',
                  lineHeight: 1,
                  color: 'background.default',
                  fontWeight: 700,
                }}
              >
                А
              </Typography>
            </Box>
            <Typography
              variant="body1"
              fontWeight={600}
              sx={{ letterSpacing: '-0.2px' }}
            >
              Афиша
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <NavLink to={ROUTES.POSTER} label="Афиша" active={pathname === ROUTES.POSTER} />
            <NavLink to={ROUTES.ADMIN} label="Управление" active={pathname.startsWith(ROUTES.ADMIN)} />
          </Box>

          <Tooltip title={mode === 'light' ? 'Тёмная тема' : 'Светлая тема'}>
            <IconButton
              onClick={toggle}
              size="small"
              sx={{
                color: 'text.secondary',
                '&:hover': { color: 'text.primary', backgroundColor: 'transparent' },
              }}
            >
              {mode === 'light'
                ? <DarkModeIcon sx={{ fontSize: 18 }} />
                : <LightModeIcon sx={{ fontSize: 18 }} />}
            </IconButton>
          </Tooltip>
        </Toolbar>
      </Container>
    </AppBar>
  )
}
