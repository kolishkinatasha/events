import {
  Alert,
  Box,
  Button,
  Container,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  Snackbar,
  Typography,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import { useState } from 'react'
import { useEventStore } from '@entities/event'
import type { Event, EventFormData } from '@entities/event'
import { EventForm } from '@features/event-form'
import { DeleteEventDialog } from '@features/delete-event'
import { AdminEventTable } from '@widgets/admin-event-table'

export function AdminEventsPage() {
  const { events, addEvent, updateEvent, deleteEvent } = useEventStore()

  const [formOpen, setFormOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<Event | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)
  const [snackbar, setSnackbar] = useState<{ text: string; severity: 'success' | 'error' } | null>(null)

  const openCreate = () => { setEditTarget(null); setFormOpen(true) }
  const openEdit = (id: string) => {
    setEditTarget(events.find((e) => e.id === id) ?? null)
    setFormOpen(true)
  }
  const closeForm = () => { setFormOpen(false); setEditTarget(null) }

  const handleSubmit = (data: EventFormData) => {
    try {
      if (editTarget) {
        updateEvent(editTarget.id, data)
        setSnackbar({ text: 'Изменения сохранены', severity: 'success' })
      } else {
        addEvent(data)
        setSnackbar({ text: 'Событие добавлено', severity: 'success' })
      }
      closeForm()
    } catch {
      setSnackbar({ text: 'Ошибка: недостаточно места в хранилище. Попробуйте уменьшить изображение.', severity: 'error' })
    }
  }

  const handleDeleteConfirm = () => {
    if (deleteTarget) {
      deleteEvent(deleteTarget)
      setDeleteTarget(null)
      setSnackbar({ text: 'Событие удалено', severity: 'success' })
    }
  }

  const freeCount = events.filter((e) => e.price == null).length
  const paidCount = events.length - freeCount

  return (
    <Box sx={{ minHeight: '100vh' }}>
      <Container maxWidth="xl" sx={{ pt: 8, pb: 10 }}>

        {/* Заголовок */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            Управление
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 2 }}>
            <Typography variant="h4">События</Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={openCreate}
              size="large"
            >
              Добавить
            </Button>
          </Box>
        </Box>

        {/* Статистика */}
        {events.length > 0 && (
          <>
            <Box sx={{ display: 'flex', gap: 4, mb: 5 }}>
              {[
                { label: 'Всего событий', value: events.length },
                { label: 'Бесплатных', value: freeCount },
                { label: 'Платных', value: paidCount },
              ].map(({ label, value }) => (
                <Box key={label}>
                  <Typography variant="h4" fontWeight={700}>{value}</Typography>
                  <Typography variant="caption" color="text.secondary">{label}</Typography>
                </Box>
              ))}
            </Box>
            <Divider sx={{ mb: 4 }} />
          </>
        )}

        <AdminEventTable events={events} onEdit={openEdit} onDelete={(id) => setDeleteTarget(id)} />
      </Container>

      {/* Форма */}
      <Dialog open={formOpen} onClose={closeForm} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ pb: 0 }}>
          {editTarget ? 'Редактировать' : 'Новое событие'}
        </DialogTitle>
        <DialogContent>
          <EventForm initial={editTarget ?? undefined} onSubmit={handleSubmit} onCancel={closeForm} />
        </DialogContent>
      </Dialog>

      <DeleteEventDialog
        open={deleteTarget !== null}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />

      <Snackbar
        open={!!snackbar}
        autoHideDuration={snackbar?.severity === 'error' ? 6000 : 3000}
        onClose={() => setSnackbar(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbar?.severity ?? 'success'} onClose={() => setSnackbar(null)} variant="filled" sx={{ borderRadius: 3 }}>
          {snackbar?.text}
        </Alert>
      </Snackbar>
    </Box>
  )
}
