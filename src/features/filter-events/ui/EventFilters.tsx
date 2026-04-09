import {
  Box,
  Button,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFnsV3'
import { ru } from 'date-fns/locale'
import { format, parseISO } from 'date-fns'
import SearchIcon from '@mui/icons-material/Search'
import { EVENT_CATEGORIES } from '@entities/event'
import type { FilterParams } from '@entities/event'
import { useFilterStore } from '../model/useFilterStore'

export function EventFilters() {
  const { category, dateFrom, dateTo, search, setCategory, setDateFrom, setDateTo, setSearch, reset } =
    useFilterStore()

  const hasActiveFilters = category !== 'Все' || dateFrom || dateTo || search

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ru}>
      <Stack spacing={3}>

        {/* Поиск */}
        <TextField
          placeholder="Поиск"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="small"
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
              </InputAdornment>
            ),
          }}
        />

        <Box>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: 'block', mb: 1.5, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', fontSize: '0.65rem' }}
          >
            Категория
          </Typography>
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 0.75,
            }}
          >
            {(['Все', ...EVENT_CATEGORIES] as Array<FilterParams['category'] | 'Все'>).map((cat) => {
              const active = category === cat
              return (
                <Box
                  key={cat}
                  onClick={() => setCategory(cat as FilterParams['category'])}
                  sx={{
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 980,
                    fontSize: '0.8rem',
                    fontWeight: active ? 600 : 400,
                    cursor: 'pointer',
                    userSelect: 'none',
                    transition: 'background 0.15s, color 0.15s',
                    backgroundColor: active ? 'text.primary' : 'background.paper',
                    color: active ? 'background.default' : 'text.secondary',
                    '&:hover': {
                      color: 'text.primary',
                    },
                  }}
                >
                  {cat}
                </Box>
              )
            })}
          </Box>
        </Box>

        {/* Период */}
        <Box>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: 'block', mb: 1.5, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', fontSize: '0.65rem' }}
          >
            Период
          </Typography>
          <Stack spacing={1.5}>
            <DatePicker
              label="Начало"
              value={dateFrom ? parseISO(dateFrom) : null}
              onChange={(d) => setDateFrom(d ? format(d, 'yyyy-MM-dd') : null)}
              slotProps={{ textField: { size: 'small', fullWidth: true } }}
            />
            <DatePicker
              label="Конец"
              value={dateTo ? parseISO(dateTo) : null}
              onChange={(d) => setDateTo(d ? format(d, 'yyyy-MM-dd') : null)}
              slotProps={{ textField: { size: 'small', fullWidth: true } }}
            />
          </Stack>
        </Box>

        {hasActiveFilters && (
          <Button
            variant="text"
            onClick={reset}
            size="small"
            sx={{ alignSelf: 'flex-start', px: 0, color: '#FF3B30', '&:hover': { backgroundColor: 'transparent' } }}
          >
            Сбросить фильтры
          </Button>
        )}
      </Stack>
    </LocalizationProvider>
  )
}
