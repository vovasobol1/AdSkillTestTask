import { Chip, Divider, Paper, Stack, Typography } from '@mui/material'
import type { Offer } from '../../types'
import { formatCurrency, formatDate } from '../../utils/format'

interface OfferSummaryCardProps {
  offer?: Offer
}

const defaultDetails = {
  direction: 'E-Commerce',
  objectType: 'App',
  goal: 'CPA',
  tracker: 'AppsFlyer',
  geo: ['RU', 'UA', 'KZ'],
}

export const OfferSummaryCard = ({ offer }: OfferSummaryCardProps) => {
  if (!offer) {
    return null
  }

  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 1,
        p: 3,
        background: 'linear-gradient(140deg, #1E40AF 0%, #3B82F6 100%)',
        color: '#FFFFFF',
        minHeight: 240,
      }}
    >
      <Stack spacing={3}>
        <Stack spacing={0.5}>
          <Typography variant="subtitle1" fontWeight={700}>
            {offer.name}
          </Typography>
          <Typography variant="subtitle2" sx={{ opacity: 0.7 }}>
            Баланс
          </Typography>
          <Typography variant="h4" fontWeight={700}>
            {formatCurrency(offer.balance)}
          </Typography>
        </Stack>

        <Divider flexItem sx={{ borderColor: 'rgba(255,255,255,0.2)' }} />

        <Stack spacing={1.5}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              Дата запуска
            </Typography>
            <Typography variant="body2" fontWeight={600}>
              {formatDate(offer.launchDate)}
            </Typography>
          </Stack>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              Направление
            </Typography>
            <Typography variant="body2" fontWeight={600}>
              {defaultDetails.direction}
            </Typography>
          </Stack>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              Объект
            </Typography>
            <Typography variant="body2" fontWeight={600}>
              {defaultDetails.objectType}
            </Typography>
          </Stack>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              Цель
            </Typography>
            <Typography variant="body2" fontWeight={600}>
              {defaultDetails.goal}
            </Typography>
          </Stack>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              Трекер
            </Typography>
            <Typography variant="body2" fontWeight={600}>
              {defaultDetails.tracker}
            </Typography>
          </Stack>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              Гео
            </Typography>
          <Stack direction="row" spacing={0.5}>
              {defaultDetails.geo.map((country) => (
                <Chip
                  key={country}
                  label={country}
                  size="small"
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.12)',
                    color: '#FFFFFF',
                  borderRadius: 1,
                    fontWeight: 500,
                  }}
                />
              ))}
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Paper>
  )
}


