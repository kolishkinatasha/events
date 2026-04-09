import { Box, Typography } from '@mui/material'

interface Props {
  message?: string
}

export function EmptyState({ message = 'Ничего не найдено' }: Props) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 14,
        gap: 1.5,
        textAlign: 'center',
      }}
    >
      <Typography sx={{ fontSize: '3rem', lineHeight: 1, mb: 0.5 }}>
        🔍
      </Typography>
      <Typography variant="h6" fontWeight={600}>
        {message}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Попробуйте изменить параметры фильтрации
      </Typography>
    </Box>
  )
}
