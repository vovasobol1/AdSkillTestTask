import { Chip } from '@mui/material'
import type { OfferStatus } from '../../types'

const STATUS_COLOR: Record<OfferStatus, 'success' | 'warning' | 'default'> = {
  active: 'success',
  paused: 'warning',
  stopped: 'default',
}

const STATUS_LABEL: Record<OfferStatus, string> = {
  active: 'Активный',
  paused: 'На паузе',
  stopped: 'Остановлен',
}

interface StatusChipProps {
  status: OfferStatus
}

export const StatusChip = ({ status }: StatusChipProps) => (
  <Chip
    label={STATUS_LABEL[status]}
    color={STATUS_COLOR[status]}
    variant="outlined"
    size="small"
  />
)


