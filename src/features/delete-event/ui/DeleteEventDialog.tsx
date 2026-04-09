import { ConfirmDialog } from '@shared/ui'

interface Props {
  open: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function DeleteEventDialog({ open, onConfirm, onCancel }: Props) {
  return (
    <ConfirmDialog
      open={open}
      title="Удалить событие?"
      description="Это действие необратимо. Событие будет удалено из афиши."
      confirmLabel="Удалить"
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  )
}
