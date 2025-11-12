import { useMemo, useState } from 'react'
import CheckIcon from '@mui/icons-material/Check'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown'
import {
  Box,
  Button,
  ListItemIcon,
  Menu,
  MenuItem,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'

export type DateRangeValue = 'all' | 'week' | 'month' | 'quarter'
export type OfferFilterValue = 'all' | 'active' | 'paused' | 'stopped'
export type CurrencyValue = 'USD' | 'EUR' | 'RUB'
export type PlatformFilterValue = 'all' | 'google' | 'vk' | 'yandex' | 'tiktok' | 'telegram' | 'avito'

interface FiltersBarProps {
  dateRange: DateRangeValue
  onDateRangeChange: (value: DateRangeValue) => void
  offerFilter: OfferFilterValue
  onOfferFilterChange: (value: OfferFilterValue) => void
  currency: CurrencyValue
  onCurrencyChange: (value: CurrencyValue) => void
  platform: PlatformFilterValue
  onPlatformChange: (value: PlatformFilterValue) => void
  onExport?: (format: string) => void
}

const exportOptions = [
  { value: 'csv', label: 'CSV' },
  { value: 'xlsx', label: 'Excel' },
  { value: 'pdf', label: 'PDF' },
]

export const FiltersBar = ({
  dateRange,
  onDateRangeChange,
  offerFilter,
  onOfferFilterChange,
  currency,
  onCurrencyChange,
  platform,
  onPlatformChange,
  onExport,
}: FiltersBarProps) => {
  const [dateAnchor, setDateAnchor] = useState<null | HTMLElement>(null)
  const [offerAnchor, setOfferAnchor] = useState<null | HTMLElement>(null)
  const [currencyAnchor, setCurrencyAnchor] = useState<null | HTMLElement>(null)
  const [platformAnchor, setPlatformAnchor] = useState<null | HTMLElement>(null)
  const [exportAnchor, setExportAnchor] = useState<null | HTMLElement>(null)

  const dateOptions = useMemo<Array<{ value: DateRangeValue; label: string }>>(
    () => [
      { value: 'all', label: 'Весь период' },
      { value: 'week', label: 'Последняя неделя' },
      { value: 'month', label: 'Последний месяц' },
      { value: 'quarter', label: 'Последний квартал' },
    ],
    [],
  )

  const offerOptions = useMemo<Array<{ value: OfferFilterValue; label: string }>>(
    () => [
      { value: 'all', label: 'Все офферы' },
      { value: 'active', label: 'Активные' },
      { value: 'paused', label: 'Пауза' },
      { value: 'stopped', label: 'Остановлены' },
    ],
    [],
  )

  const currencyOptions = useMemo<Array<{ value: CurrencyValue; label: string }>>(
    () => [
      { value: 'USD', label: 'USD' },
      { value: 'EUR', label: 'EUR' },
      { value: 'RUB', label: 'RUB' },
    ],
    [],
  )

  const platformOptions = useMemo<Array<{ value: PlatformFilterValue; label: string }>>(
    () => [
      { value: 'all', label: 'Все площадки' },
      { value: 'google', label: 'Google Ads' },
      { value: 'vk', label: 'VK Реклама' },
      { value: 'yandex', label: 'Яндекс.Директ' },
      { value: 'tiktok', label: 'TikTok Ads' },
      { value: 'telegram', label: 'Telegram Ads' },
      { value: 'avito', label: 'Авито' },
    ],
    [],
  )

  const handleExport = (format: string) => {
    onExport?.(format)
    setExportAnchor(null)
  }

  const getLabel = <T extends string>(value: T, options: Array<{ value: T; label: string }>) =>
    options.find((option) => option.value === value)?.label ?? value

  const buttonSx: SxProps<Theme> = {
    borderRadius: '12px',
    textTransform: 'none',
    justifyContent: 'flex-start',
    px: 1.75,
    minWidth: { xs: '100%', sm: 180 },
  }

  const renderMenuItems = <T extends string>(
    options: Array<{ value: T; label: string }>,
    currentValue: T,
    onSelect: (value: T) => void,
    onClose: () => void,
  ) =>
    options.map((option) => (
      <MenuItem
        key={option.value}
        onClick={() => {
          onSelect(option.value)
          onClose()
        }}
        selected={option.value === currentValue}
      >
        <ListItemIcon sx={{ minWidth: 28 }}>
          {option.value === currentValue ? <CheckIcon fontSize="small" /> : null}
        </ListItemIcon>
        {option.label}
      </MenuItem>
    ))

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, md: 2.5 },
        borderRadius: 1,
        backgroundColor: '#FFFFFF',
        boxShadow: '0 18px 45px -28px rgba(15, 23, 42, 0.25)',
      }}
    >
      <Stack spacing={2}>
        <Typography variant="h6" fontWeight={700}>
          Офферы
        </Typography>

        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems={{ md: 'center' }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: 1.5,
              flexWrap: 'wrap',
              flexGrow: 1,
            }}
          >
            <Button
              variant="outlined"
              size="small"
              onClick={(event) => setDateAnchor(event.currentTarget)}
              startIcon={<CheckIcon fontSize="small" />}
              endIcon={<ArrowDropDownIcon />}
              sx={buttonSx}
            >
              {getLabel(dateRange, dateOptions)}
            </Button>
            <Menu anchorEl={dateAnchor} open={Boolean(dateAnchor)} onClose={() => setDateAnchor(null)}>
              {renderMenuItems(dateOptions, dateRange, onDateRangeChange, () => setDateAnchor(null))}
            </Menu>

            <Button
              variant="outlined"
              size="small"
              onClick={(event) => setOfferAnchor(event.currentTarget)}
              startIcon={<CheckIcon fontSize="small" />}
              endIcon={<ArrowDropDownIcon />}
              sx={buttonSx}
            >
              {getLabel(offerFilter, offerOptions)}
            </Button>
            <Menu anchorEl={offerAnchor} open={Boolean(offerAnchor)} onClose={() => setOfferAnchor(null)}>
              {renderMenuItems(offerOptions, offerFilter, onOfferFilterChange, () => setOfferAnchor(null))}
            </Menu>

            <Button
              variant="outlined"
              size="small"
              onClick={(event) => setCurrencyAnchor(event.currentTarget)}
              startIcon={<CheckIcon fontSize="small" />}
              endIcon={<ArrowDropDownIcon />}
              sx={buttonSx}
            >
              {getLabel(currency, currencyOptions)}
            </Button>
            <Menu anchorEl={currencyAnchor} open={Boolean(currencyAnchor)} onClose={() => setCurrencyAnchor(null)}>
              {renderMenuItems(currencyOptions, currency, onCurrencyChange, () => setCurrencyAnchor(null))}
            </Menu>

            <Button
              variant="outlined"
              size="small"
              onClick={(event) => setPlatformAnchor(event.currentTarget)}
              startIcon={<CheckIcon fontSize="small" />}
              endIcon={<ArrowDropDownIcon />}
              sx={buttonSx}
            >
              {getLabel(platform, platformOptions)}
            </Button>
            <Menu anchorEl={platformAnchor} open={Boolean(platformAnchor)} onClose={() => setPlatformAnchor(null)}>
              {renderMenuItems(platformOptions, platform, onPlatformChange, () => setPlatformAnchor(null))}
            </Menu>
          </Box>

          <Button
            variant="outlined"
            size="small"
            onClick={(event) => setExportAnchor(event.currentTarget)}
            sx={{ borderRadius: 1, textTransform: 'none', minWidth: { xs: '100%', md: 'auto' }, ml: { md: 'auto' } }}
          >
            Экспорт
          </Button>
          <Menu anchorEl={exportAnchor} open={Boolean(exportAnchor)} onClose={() => setExportAnchor(null)}>
            {exportOptions.map((option) => (
              <MenuItem key={option.value} onClick={() => handleExport(option.value)}>
                {option.label}
              </MenuItem>
            ))}
          </Menu>
        </Stack>
      </Stack>
    </Paper>
  )
}

