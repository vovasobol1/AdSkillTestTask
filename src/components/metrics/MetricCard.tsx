import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown'
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp'
import TrendingFlatIcon from '@mui/icons-material/TrendingFlat'
import PaidOutlinedIcon from '@mui/icons-material/PaidOutlined'
import MouseOutlinedIcon from '@mui/icons-material/MouseOutlined'
import BoltOutlinedIcon from '@mui/icons-material/BoltOutlined'
import InsightsOutlinedIcon from '@mui/icons-material/InsightsOutlined'
import { Avatar, Box, Stack, Typography } from '@mui/material'
import type { Metric, MetricChange } from '../../types'
import {
  formatCurrency,
  formatDecimal,
  formatNumber,
  formatPercentChange,
} from '../../utils/format'

interface MetricCardProps {
  metric: Metric
  currency: string
}

const currencySymbols: Record<string, string> = {
  USD: '$',
  RUB: '₽',
  EUR: '€',
}

const getCurrencySymbol = (currency: string) => currencySymbols[currency.toUpperCase()] ?? '₽'

const getMetricValue = (metric: Metric, currency: string) => {
  switch (metric.id) {
    case 'expenses':
      return formatCurrency(metric.value, currency)
    case 'clicks':
      return formatNumber(metric.value)
    case 'cpc':
    case 'cpa':
      return `${formatDecimal(metric.value)} ${getCurrencySymbol(currency)}`
    default:
      return metric.value
  }
}

const ChangeIcon = ({ type }: { type: MetricChange['type'] }) => {
  switch (type) {
    case 'increase':
      return <ArrowDropUpIcon fontSize="small" />
    case 'decrease':
      return <ArrowDropDownIcon fontSize="small" />
    default:
      return <TrendingFlatIcon fontSize="small" />
  }
}

export const MetricCard = ({ metric, currency }: MetricCardProps) => {
  const { change } = metric
  const isIncrease = change?.type === 'increase'
  const isDecrease = change?.type === 'decrease'

  const config = {
    expenses: {
      background: '#FFFFFF',
      color: '#000000',
      iconColor: '#1E40AF',
      icon: <PaidOutlinedIcon />,
    },
    clicks: {
      background: '#FFFFFF',
      color: '#000000',
      iconColor: '#0F5132',
      icon: <MouseOutlinedIcon />,
    },
    cpc: {
      background: '#FFFFFF',
      color: '#000000',
      iconColor: '#7F1D1D',
      icon: <BoltOutlinedIcon />,
    },
    cpa: {
      background: '#FFFFFF',
      color: '#000000',
      iconColor: '#4C1D95',
      icon: <InsightsOutlinedIcon />,
    },
  } as const

  const card = config[metric.id] ?? config.expenses

  return (
    <Box
      sx={{
        height: '100%',
        borderRadius: '24px',
        p: 3,
        backgroundColor: card.background,
        border: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <Stack spacing={2} alignItems="flex-start">
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ width: '100%' }}>
          <Typography variant="subtitle2" sx={{ color: card.color, fontWeight: 600, opacity: 0.9 }}>
            {metric.label}
          </Typography>
          <Avatar
            sx={{
              bgcolor: 'rgba(255,255,255,0.9)',
              color: card.iconColor,
              width: 36,
              height: 36,
            }}
          >
            {card.icon}
          </Avatar>
        </Stack>
        <Typography variant="h4" sx={{ color: card.color }}>
          {getMetricValue(metric, currency)}
        </Typography>
        {change && (
          <Stack direction="row" spacing={1} alignItems="center">
            <Box
              sx={{
                color: isIncrease ? '#16A34A' : isDecrease ? '#DC2626' : 'text.secondary',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <ChangeIcon type={change.type} />
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: isIncrease ? '#16A34A' : isDecrease ? '#DC2626' : 'text.secondary',
                fontWeight: 600,
              }}
            >
              {formatPercentChange(change.value)}
            </Typography>
            {change.previousValue !== undefined && (
              <Typography variant="body2" color="text.secondary">
                vs {getMetricValue({ ...metric, value: change.previousValue }, currency)}
              </Typography>
            )}
          </Stack>
        )}
      </Stack>
    </Box>
  )
}

