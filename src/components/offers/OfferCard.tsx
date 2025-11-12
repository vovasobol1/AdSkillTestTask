import {
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  Divider,
  Stack,
  Typography,
  Box,
} from '@mui/material'
import type { Offer } from '../../types'
import { formatCurrency, formatDate } from '../../utils/format'
import { PlatformBadges } from '../common/PlatformBadges'
import { StatusChip } from '../common/StatusChip'

interface OfferCardProps {
  offer: Offer
  selected: boolean
  onToggle: (id: string) => void
  currency: string
}

export const OfferCard = ({ offer, selected, onToggle, currency }: OfferCardProps) => (
  <Card variant="outlined" sx={{ borderRadius: 1 }}>
    <CardHeader
      avatar={
        <Checkbox
          checked={selected}
          onChange={() => onToggle(offer.id)}
          inputProps={{ 'aria-label': `Выбрать ${offer.name}` }}
        />
      }
      action={<StatusChip status={offer.status} />}
      title={
        <Typography variant="subtitle1" fontWeight={600}>
          {offer.name}
        </Typography>
      }
      subheader={`Запуск: ${formatDate(offer.launchDate)}`}
    />
    <CardContent>
      <Stack spacing={2}>
        <Stack spacing={0.5}>
          <Typography variant="caption" color="text.secondary">
            Площадки
          </Typography>
          <PlatformBadges platforms={offer.platforms} />
        </Stack>
        <Divider />
        <Stack direction="row" justifyContent="space-between">
          <Box>
            <Typography variant="caption" color="text.secondary">
              Баланс
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {formatCurrency(offer.balance, currency)}
            </Typography>
          </Box>
          <Box textAlign="right">
            <Typography variant="caption" color="text.secondary">
              Расход
            </Typography>
            <Typography variant="body1">
              {formatCurrency(offer.spent, currency)}
            </Typography>
            {offer.spent > offer.balance && (
              <Typography variant="caption" color="error">
                превышение
              </Typography>
            )}
          </Box>
        </Stack>
      </Stack>
    </CardContent>
  </Card>
)


