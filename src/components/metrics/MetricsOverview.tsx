import { Box, Paper, Skeleton, Typography } from '@mui/material'
import { MetricCard } from './MetricCard'
import type { Metric } from '../../types'

interface MetricsOverviewProps {
  metrics: Metric[]
  isLoading: boolean
  error?: string | null
  currency: string
}

const paperSx = {
  p: { xs: 2, md: 2.5 },
  borderRadius: 1,
  backgroundColor: '#FFFFFF',
  boxShadow: '0 18px 45px -28px rgba(15, 23, 42, 0.25)',
}

const gridSx = {
  display: 'grid',
  gap: { xs: 2, md: 2.5 },
  gridTemplateColumns: {
    xs: '1fr',
    sm: 'repeat(2, minmax(0, 1fr))',
    lg: 'repeat(4, minmax(0, 1fr))',
  },
}

export const MetricsOverview = ({ metrics, isLoading, error, currency }: MetricsOverviewProps) => {
  if (isLoading) {
    return (
      <Paper elevation={0} sx={paperSx}>
        <Box sx={gridSx}>
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} variant="rounded" height={140} />
          ))}
        </Box>
      </Paper>
    )
  }

  if (error) {
    return (
      <Paper elevation={0} sx={paperSx}>
        <Typography color="error" variant="body2">
          {error}
        </Typography>
      </Paper>
    )
  }

  return (
    <Paper elevation={0} sx={paperSx}>
      <Box sx={gridSx}>
        {metrics.map((metric) => (
          <Box key={metric.id} sx={{ height: '100%' }}>
            <MetricCard metric={metric} currency={currency} />
          </Box>
        ))}
      </Box>
    </Paper>
  )
}


