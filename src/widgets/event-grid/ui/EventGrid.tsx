import { Box, Grid, Typography } from '@mui/material'
import { useEventStore, filterEvents, EventCard } from '@entities/event'
import { useFilterStore } from '@features/filter-events'
import { EmptyState } from '@shared/ui'

export function EventGrid() {
  const events = useEventStore((s) => s.events)
  const filters = useFilterStore()
  const filtered = filterEvents(events, filters)

  if (filtered.length === 0) {
    return <EmptyState message="Нет событий по заданным фильтрам" />
  }

  const [featured, ...rest] = filtered

  return (
    <Box>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: 'block', mb: 2.5, letterSpacing: '-0.1px' }}
      >
        {filtered.length} {filtered.length === 1 ? 'событие' : filtered.length < 5 ? 'события' : 'событий'}
      </Typography>

      <Box
        sx={{
          mb: 3,
          animation: 'fadeUp 0.4s ease both',
          '@keyframes fadeUp': {
            from: { opacity: 0, transform: 'translateY(16px)' },
            to:   { opacity: 1, transform: 'translateY(0)' },
          },
        }}
      >
        <EventCard event={featured} featured />
      </Box>

      {rest.length > 0 && (
        <Grid container spacing={2}>
          {rest.map((event, i) => (
            <Grid item xs={12} sm={6} lg={4} key={event.id}>
              <Box
                sx={{
                  height: '100%',
                  animation: 'fadeUp 0.4s ease both',
                  animationDelay: `${(i + 1) * 60}ms`,
                  '@keyframes fadeUp': {
                    from: { opacity: 0, transform: 'translateY(16px)' },
                    to:   { opacity: 1, transform: 'translateY(0)' },
                  },
                }}
              >
                <EventCard event={event} />
              </Box>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  )
}
