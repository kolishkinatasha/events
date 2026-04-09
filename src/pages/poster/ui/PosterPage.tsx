import {
  Box,
  Container,
  Drawer,
  Fab,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import TuneIcon from '@mui/icons-material/Tune'
import { useState } from 'react'
import { EventFilters } from '@features/filter-events'
import { EventGrid } from '@widgets/event-grid'

const SIDEBAR_WIDTH = 260

export function PosterPage() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <Box sx={{ minHeight: '100vh' }}>
      <Box
        sx={{
          pt: { xs: 6, md: 10 },
          pb: { xs: 5, md: 7 },
          px: 2,
          textAlign: 'center',
        }}
      >
        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontSize: '0.7rem',
            fontWeight: 600,
            mb: 2,
          }}
        >
          События рядом с вами
        </Typography>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            letterSpacing: '-1px',
            lineHeight: 1.05,
            fontSize: { xs: '2.2rem', md: '3rem' },
          }}
        >
          Афиша
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mt: 1.5, maxWidth: 440, mx: 'auto', lineHeight: 1.6 }}
        >
          Концерты, выставки, спектакли — всё интересное в одном месте
        </Typography>
      </Box>

      <Container maxWidth="xl" sx={{ pb: 10 }}>
        <Box sx={{ display: 'flex', gap: 5, alignItems: 'flex-start' }}>
          {/* Сайдбар фильтров */}
          {!isMobile && (
            <Box
              sx={{
                width: SIDEBAR_WIDTH,
                flexShrink: 0,
                position: 'sticky',
                top: 68,
              }}
            >
              <EventFilters />
            </Box>
          )}

          {/* Сетка */}
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <EventGrid />
          </Box>
        </Box>
      </Container>

      {isMobile && (
        <Tooltip title="Фильтры">
          <Fab
            size="medium"
            onClick={() => setDrawerOpen(true)}
            sx={{
              position: 'fixed',
              bottom: 24,
              right: 24,
              backgroundColor: 'text.primary',
              color: 'background.default',
              boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
              '&:hover': { backgroundColor: 'text.primary', opacity: 0.9 },
            }}
          >
            <TuneIcon sx={{ fontSize: 20 }} />
          </Fab>
        </Tooltip>
      )}

      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: SIDEBAR_WIDTH + 40,
            p: 3,
            borderRadius: '0 20px 20px 0',
          },
        }}
      >
        <EventFilters />
      </Drawer>
    </Box>
  )
}
