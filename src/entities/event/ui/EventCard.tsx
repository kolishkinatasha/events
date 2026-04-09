import { Box, Card, Typography } from '@mui/material'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import { differenceInDays, parseISO } from 'date-fns'
import { formatEventDate } from '@shared/lib/formatDate'
import type { Event } from '../model/types'

interface Props {
  event: Event
  featured?: boolean
}

const CATEGORY_ACCENT: Record<string, string> = {
  'Концерт':   '#FF375F',
  'Выставка':  '#0071E3',
  'Спектакль': '#BF5AF2',
  'Фестиваль': '#30D158',
  'Лекция':    '#FF9F0A',
  'Спорт':     '#FF6B00',
  'Прочее':    '#86868B',
}

export function EventCard({ event, featured = false }: Props) {
  const accent = CATEGORY_ACCENT[event.category] ?? '#86868B'

  const daysUntil = differenceInDays(parseISO(event.date), new Date())
  const isSoon = daysUntil >= 0 && daysUntil <= 7

  if (featured) {
    return (
      <Card
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          overflow: 'hidden',
          borderRadius: 3,
          mb: 0,
          position: 'relative',
        }}
      >
        {/* Фото */}
        <Box
          sx={{
            flexShrink: 0,
            width: { xs: '100%', md: '52%' },
            height: { xs: 240, md: 380 },
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box
            component="img"
            src={event.imageUrl || `https://placehold.co/800x400/1c1c1e/86868b?text=`}
            alt={event.title}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              transition: 'transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)',
              '.MuiCard-root:hover &': { transform: 'scale(1.04)' },
            }}
          />
          {isSoon && (
            <Box
              sx={{
                position: 'absolute',
                top: 16,
                left: 16,
                px: 1.5,
                py: 0.4,
                borderRadius: 980,
                backgroundColor: accent,
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
              }}
            >
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  backgroundColor: '#fff',
                  animation: 'pulse 1.5s ease-in-out infinite',
                  '@keyframes pulse': {
                    '0%, 100%': { opacity: 1 },
                    '50%': { opacity: 0.4 },
                  },
                }}
              />
              <Typography sx={{ fontSize: '0.7rem', fontWeight: 700, color: '#fff', letterSpacing: '0.08em' }}>
                СКОРО
              </Typography>
            </Box>
          )}
        </Box>

        {/* Контент */}
        <Box
          sx={{
            flex: 1,
            p: { xs: 3, md: 4 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Box sx={{ width: 3, height: 20, borderRadius: 2, backgroundColor: accent }} />
            <Typography
              sx={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: accent,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              {event.category}
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary', ml: 'auto' }}>
              ★ Событие недели
            </Typography>
          </Box>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: '-0.5px',
              mb: 1.5,
            }}
          >
            {event.title}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 3, lineHeight: 1.65, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
          >
            {event.description}
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CalendarMonthIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary">
                {formatEventDate(event.date)}, {event.time}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <LocationOnIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary">{event.location}</Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h6" fontWeight={700}>
              {event.price != null ? `${event.price} ₽` : 'Бесплатно'}
            </Typography>
          </Box>
        </Box>
      </Card>
    )
  }

  // Обычная карточка
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Фото */}
      <Box sx={{ position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
        <Box
          component="img"
          src={event.imageUrl || `https://placehold.co/600x300/1c1c1e/86868b?text=`}
          alt={event.title}
          sx={{
            width: '100%',
            height: 200,
            objectFit: 'cover',
            display: 'block',
            transition: 'transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94)',
            '.MuiCard-root:hover &': { transform: 'scale(1.05)' },
          }}
        />
        {/* Тонкая цветная линия сверху */}
        <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, backgroundColor: accent }} />

        {isSoon && (
          <Box
            sx={{
              position: 'absolute',
              top: 12,
              right: 12,
              px: 1.25,
              py: 0.35,
              borderRadius: 980,
              backgroundColor: accent,
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
            }}
          >
            <Box
              sx={{
                width: 5,
                height: 5,
                borderRadius: '50%',
                backgroundColor: '#fff',
                animation: 'pulse 1.5s ease-in-out infinite',
                '@keyframes pulse': {
                  '0%, 100%': { opacity: 1 },
                  '50%': { opacity: 0.3 },
                },
              }}
            />
            <Typography sx={{ fontSize: '0.65rem', fontWeight: 700, color: '#fff', letterSpacing: '0.08em' }}>
              СКОРО
            </Typography>
          </Box>
        )}
      </Box>

      {/* Контент */}
      <Box sx={{ p: 2.5, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 1.25 }}>
          <Box sx={{ width: 2.5, height: 14, borderRadius: 2, backgroundColor: accent, flexShrink: 0 }} />
          <Typography sx={{ fontSize: '0.7rem', fontWeight: 600, color: accent, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            {event.category}
          </Typography>
        </Box>

        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 600,
            lineHeight: 1.3,
            mb: 1,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {event.title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            flexGrow: 1,
            lineHeight: 1.6,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {event.description}
        </Typography>

        <Box
          sx={{
            pt: 2,
            borderTop: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            flexDirection: 'column',
            gap: 0.6,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <CalendarMonthIcon sx={{ fontSize: 13, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              {formatEventDate(event.date)}, {event.time}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
              <LocationOnIcon sx={{ fontSize: 13, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary" noWrap sx={{ maxWidth: 130 }}>
                {event.location}
              </Typography>
            </Box>
            <Typography variant="caption" fontWeight={700} sx={{ color: 'text.primary', flexShrink: 0 }}>
              {event.price != null ? `${event.price} ₽` : 'Бесплатно'}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Card>
  )
}
