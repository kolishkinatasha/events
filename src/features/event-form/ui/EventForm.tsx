import {
  Box,
  Button,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import UploadFileIcon from '@mui/icons-material/UploadFile'
import DeleteIcon from '@mui/icons-material/Delete'
import { Controller, useForm } from 'react-hook-form'
import { useRef } from 'react'
import { EVENT_CATEGORIES } from '@entities/event'
import type { Event, EventFormData } from '@entities/event'
import { compressImage } from '@shared/lib/compressImage'

interface Props {
  initial?: Event
  onSubmit: (data: EventFormData) => void
  onCancel: () => void
}

export function EventForm({ initial, onSubmit, onCancel }: Props) {
  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<EventFormData>({
    defaultValues: initial ?? {
      title: '',
      description: '',
      date: '',
      time: '',
      location: '',
      category: 'Прочее',
      imageUrl: '',
      price: undefined,
    },
  })

  const fileInputRef = useRef<HTMLInputElement>(null)
  const imageUrl = watch('imageUrl')

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    e.target.value = ''
    const compressed = await compressImage(file)
    setValue('imageUrl', compressed, { shouldValidate: true })
  }

  const handleRemoveImage = () => {
    setValue('imageUrl', '')
  }

  return (
    <Stack component="form" onSubmit={handleSubmit(onSubmit)} spacing={2} sx={{ pt: 1 }}>
      <Controller
        name="title"
        control={control}
        rules={{ required: 'Обязательное поле' }}
        render={({ field }) => (
          <TextField
            {...field}
            label="Название"
            error={!!errors.title}
            helperText={errors.title?.message}
            fullWidth
          />
        )}
      />

      <Controller
        name="description"
        control={control}
        rules={{ required: 'Обязательное поле' }}
        render={({ field }) => (
          <TextField
            {...field}
            label="Описание"
            multiline
            rows={3}
            error={!!errors.description}
            helperText={errors.description?.message}
            fullWidth
          />
        )}
      />

      <Stack direction="row" spacing={2}>
        <Controller
          name="date"
          control={control}
          rules={{ required: 'Укажите дату' }}
          render={({ field }) => (
            <TextField
              {...field}
              label="Дата"
              type="date"
              InputLabelProps={{ shrink: true }}
              error={!!errors.date}
              helperText={errors.date?.message}
              fullWidth
            />
          )}
        />
        <Controller
          name="time"
          control={control}
          rules={{ required: 'Укажите время' }}
          render={({ field }) => (
            <TextField
              {...field}
              label="Время"
              type="time"
              InputLabelProps={{ shrink: true }}
              error={!!errors.time}
              helperText={errors.time?.message}
              fullWidth
            />
          )}
        />
      </Stack>

      <Controller
        name="location"
        control={control}
        rules={{ required: 'Укажите место проведения' }}
        render={({ field }) => (
          <TextField
            {...field}
            label="Место проведения"
            error={!!errors.location}
            helperText={errors.location?.message}
            fullWidth
          />
        )}
      />

      <Controller
        name="category"
        control={control}
        render={({ field }) => (
          <FormControl fullWidth>
            <InputLabel>Категория</InputLabel>
            <Select {...field} label="Категория">
              {EVENT_CATEGORIES.map((c) => (
                <MenuItem key={c} value={c}>
                  {c}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}
      />

      {/* Загрузка изображения */}
      <Box>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          Изображение
        </Typography>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />
        {imageUrl ? (
          <Box sx={{ position: 'relative', display: 'inline-block', width: '100%' }}>
            <Box
              component="img"
              src={imageUrl}
              alt="Превью"
              sx={{
                width: '100%',
                height: 180,
                objectFit: 'cover',
                borderRadius: 2,
                display: 'block',
              }}
            />
            <IconButton
              onClick={handleRemoveImage}
              size="small"
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                bgcolor: 'rgba(0,0,0,0.5)',
                color: 'white',
                '&:hover': { bgcolor: 'rgba(0,0,0,0.75)' },
              }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Box>
        ) : (
          <Box
            onClick={() => fileInputRef.current?.click()}
            sx={{
              border: '2px dashed',
              borderColor: 'divider',
              borderRadius: 2,
              height: 120,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
              cursor: 'pointer',
              color: 'text.secondary',
              transition: 'border-color 0.2s, color 0.2s',
              '&:hover': { borderColor: 'primary.main', color: 'primary.main' },
            }}
          >
            <UploadFileIcon />
            <Typography variant="body2">Нажмите, чтобы выбрать файл</Typography>
            <Typography variant="caption">PNG, JPG, WEBP до 5 МБ</Typography>
          </Box>
        )}
        {!imageUrl && (
          <Button
            size="small"
            startIcon={<UploadFileIcon />}
            onClick={() => fileInputRef.current?.click()}
            sx={{ mt: 1 }}
          >
            Загрузить фото
          </Button>
        )}
      </Box>

      <Controller
        name="price"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            value={field.value ?? ''}
            label="Цена (оставьте пустым — бесплатно)"
            type="number"
            InputProps={{
              startAdornment: <InputAdornment position="start">₽</InputAdornment>,
            }}
            onChange={(e) =>
              field.onChange(e.target.value === '' ? undefined : Number(e.target.value))
            }
            fullWidth
          />
        )}
      />

      <Stack direction="row" spacing={2} justifyContent="flex-end">
        <Button variant="outlined" onClick={onCancel}>
          Отмена
        </Button>
        <Button variant="contained" type="submit">
          {initial ? 'Сохранить изменения' : 'Создать событие'}
        </Button>
      </Stack>
    </Stack>
  )
}
