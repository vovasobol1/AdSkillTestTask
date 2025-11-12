import {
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
import { formatCurrency, formatDecimal } from '../../utils/format'

interface OfferPlatformsCardProps {
  offer?: Offer
}

export const OfferPlatformsCard = ({ offer }: OfferPlatformsCardProps) => {
  if (!offer) {
    return null
  }

  const platforms = offer.platforms.map((platform, index) => {
    const share = 1 / offer.platforms.length
    const balance = offer.balance * share
    const spent = offer.spent * share
    const avgCpcValue = Math.max(0.08, Math.min(0.75, spent / 50000 + index * 0.07))
    const avgCpaValue = Math.max(2.1, Math.min(8.5, spent / 3400 + index * 0.9))

    return {
      id: platform.id,
      name: platform.name,
      color: platform.color,
      balance: formatCurrency(balance),
      accounts: 8 + index * 2,
      avgCpc: formatDecimal(avgCpcValue, 2),
      avgCpa: formatDecimal(avgCpaValue, 2),
    }
  })

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 1,
        backgroundColor: '#FFFFFF',
        minHeight: 240,
      }}
    >
      <Stack spacing={2}>
        <Typography variant="subtitle1" fontWeight={600}>
          Рекламные площадки
        </Typography>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ '& th': { color: 'text.secondary', fontSize: 12, fontWeight: 500 } }}>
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
                    {platform.balance}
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
  )
}


