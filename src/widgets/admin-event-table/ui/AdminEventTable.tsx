import {
  Box,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import { formatEventDateShort } from '@shared/lib/formatDate'
import type { Event } from '@entities/event'

interface Props {
  events: Event[]
  onEdit: (id: string) => void
  onDelete: (id: string) => void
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

export function AdminEventTable({ events, onEdit, onDelete }: Props) {
  if (events.length === 0) {
    return (
      <Box sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h6" fontWeight={600} sx={{ mb: 0.5 }}>
          Нет событий
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Нажмите «Добавить», чтобы создать первое событие
        </Typography>
      </Box>
    )
  }

  return (
    <TableContainer sx={{ borderRadius: 3, overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Событие</TableCell>
            <TableCell>Дата</TableCell>
            <TableCell>Категория</TableCell>
            <TableCell>Место</TableCell>
            <TableCell>Цена</TableCell>
            <TableCell align="right" sx={{ width: 88 }} />
          </TableRow>
        </TableHead>
        <TableBody>
          {events.map((event) => {
            const accent = CATEGORY_ACCENT[event.category] ?? '#86868B'
            return (
              <TableRow key={event.id}>
                {/* Событие с миниатюрой */}
                <TableCell sx={{ maxWidth: 260 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box
                      component={event.imageUrl ? 'img' : 'div'}
                      src={event.imageUrl || undefined}
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: 2,
                        objectFit: 'cover',
                        flexShrink: 0,
                        backgroundColor: 'background.paper',
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                    />
                    <Typography variant="body2" fontWeight={600} noWrap>
                      {event.title}
                    </Typography>
                  </Box>
                </TableCell>

                {/* Дата */}
                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  <Typography variant="body2">{formatEventDateShort(event.date)}</Typography>
                  <Typography variant="caption" color="text.secondary">{event.time}</Typography>
                </TableCell>

                {/* Категория */}
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: accent, flexShrink: 0 }} />
                    <Typography variant="caption" fontWeight={500}>{event.category}</Typography>
                  </Box>
                </TableCell>

                {/* Место */}
                <TableCell sx={{ maxWidth: 160 }}>
                  <Typography variant="body2" color="text.secondary" noWrap>
                    {event.location}
                  </Typography>
                </TableCell>

                {/* Цена */}
                <TableCell>
                  <Typography variant="body2" fontWeight={600}>
                    {event.price != null ? `${event.price} ₽` : 'Бесплатно'}
                  </Typography>
                </TableCell>

                {/* Действия */}
                <TableCell align="right">
                  <Tooltip title="Редактировать">
                    <IconButton size="small" onClick={() => onEdit(event.id)} sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}>
                      <EditIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Удалить">
                    <IconButton size="small" onClick={() => onDelete(event.id)} sx={{ color: 'text.secondary', '&:hover': { color: 'error.main' } }}>
                      <DeleteIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
