import {
  Chip,
  Divider,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import type { Offer } from '../../types'
import { formatCurrency, formatDate, formatDecimal } from '../../utils/format'

interface SelectedOffersDetailsProps {
  offers: Offer[]
  currency: string
}

const defaultDetails = {
  direction: 'E-Commerce',
  objectType: 'App',
  goal: 'CPA',
  tracker: 'AppsFlyer',
  geo: ['RU', 'UA', 'KZ'],
}

const buildPlatformsSummary = (offers: Offer[]) => {
  const summary = new Map<
    string,
    {
      id: string
      name: string
      color: string
      balance: number
      spent: number
      offersCount: number
    }
  >()

  offers.forEach((offer) => {
    offer.platforms.forEach((platform) => {
      const share = 1 / offer.platforms.length
      const existing = summary.get(platform.id)
      if (existing) {
        existing.balance += offer.balance * share
        existing.spent += offer.spent * share
        existing.offersCount += 1
      } else {
        summary.set(platform.id, {
          id: platform.id,
          name: platform.name,
          color: platform.color,
          balance: offer.balance * share,
          spent: offer.spent * share,
          offersCount: 1,
        })
      }
    })
  })

  return Array.from(summary.values()).sort((a, b) => b.balance - a.balance)
}

export const SelectedOffersDetails = ({ offers, currency }: SelectedOffersDetailsProps) => {
  if (offers.length === 0) {
    return null
  }

  const totalBalance = offers.reduce((sum, offer) => sum + offer.balance, 0)
  const launchDateTimestamp = offers.reduce((earliest, offer) => {
    const value = new Date(offer.launchDate).getTime()
    return Number.isNaN(value) ? earliest : Math.min(earliest, value)
  }, Number.POSITIVE_INFINITY)

  const platforms = buildPlatformsSummary(offers).map((platform) => {
    const accounts = Math.max(1, platform.offersCount * 4)
    const avgCpcValue = platform.spent / (platform.offersCount * 50000 || 1)
    const avgCpaValue = platform.spent / (platform.offersCount * 3200 || 1)

    return {
      ...platform,
      accounts,
      avgCpc: formatDecimal(avgCpcValue, 2),
      avgCpa: formatDecimal(avgCpaValue, 2),
      formattedBalance: formatCurrency(platform.balance, currency),
    }
  })

  return (
    <Stack
      spacing={2.5}
      direction={{ xs: 'column', lg: 'row' }}
      sx={{ width: '100%' }}
      alignItems="stretch"
    >
      <Paper
        elevation={0}
        sx={{
          borderRadius: 1,
          p: { xs: 2.5, md: 3 },
          backgroundColor: '#FFFFFF',
          color: 'text.primary',
          border: '1px solid',
          borderColor: 'divider',
          flex: { xs: '1 1 100%', lg: '1 1 0%' },
          minWidth: 0,
        }}
      >
        <Stack spacing={2.5}>
          <Stack spacing={0.5}>
            <Typography variant="subtitle1" sx={{ color: 'text.secondary' }}>
              Баланс
            </Typography>
            <Typography variant="h3" fontWeight={700}>
              {formatCurrency(totalBalance, currency)}
            </Typography>
          </Stack>

          <Divider flexItem sx={{ borderColor: 'divider' }} />

          <Stack spacing={1.5}>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Дата запуска
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                {Number.isFinite(launchDateTimestamp) ? formatDate(launchDateTimestamp) : '—'}
              </Typography>
            </Stack>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Направление
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                {defaultDetails.direction}
              </Typography>
            </Stack>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Объект
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                {defaultDetails.objectType}
              </Typography>
            </Stack>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Цель
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                {defaultDetails.goal}
              </Typography>
            </Stack>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Трекер
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                {defaultDetails.tracker}
              </Typography>
            </Stack>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Гео
              </Typography>
              <Stack direction="row" spacing={0.5}>
                {defaultDetails.geo.map((country) => (
                  <Chip
                    key={country}
                    label={country}
                    size="small"
                    sx={{
                      bgcolor: 'rgba(15,23,42,0.06)',
                      color: 'text.primary',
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

      <Paper
        elevation={0}
        sx={{
          borderRadius: 1,
          p: { xs: 2.5, md: 3 },
          backgroundColor: '#FFFFFF',
          border: '1px solid',
          borderColor: 'divider',
          flex: { xs: '1 1 100%', lg: '1 1 0%' },
          minWidth: 0,
        }}
      >
        <Stack spacing={2}>
          <Typography variant="subtitle1" fontWeight={600}>
            Рекламные площадки
          </Typography>
          <Table size="small">
            <TableHead>
              <TableRow
                sx={{
                  '& th': {
                    color: 'text.secondary',
                    fontSize: 12,
                    fontWeight: 500,
                    textTransform: 'uppercase',
                  },
                }}
              >
                <TableCell>Площадка</TableCell>
                <TableCell>Баланс</TableCell>
                <TableCell align="center">Аккаунтов</TableCell>
                <TableCell align="center">AVG CPC</TableCell>
                <TableCell align="center">AVG CPA</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {platforms.map((platform) => (
                <TableRow key={platform.id} hover sx={{ '& td': { borderBottom: 'none', py: 1.5 } }}>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Stack
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: 999,
                          backgroundColor: platform.color,
                        }}
                      />
                      <Typography variant="body2" fontWeight={600}>
                        {platform.name}
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight={600}>
                      {platform.formattedBalance}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Typography variant="body2">{platform.accounts}</Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Typography variant="body2">{platform.avgCpc}</Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Typography variant="body2">{platform.avgCpa}</Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Stack>
      </Paper>
    </Stack>
  )
}

