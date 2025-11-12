import {
  Box,
  Checkbox,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Typography,
} from '@mui/material'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import type { Offer, OffersSortKey, SortOrder } from '../../types'
import { formatCurrency, formatDate } from '../../utils/format'
import { PlatformBadges } from '../common/PlatformBadges'
import { StatusChip } from '../common/StatusChip'

interface OffersTableProps {
  offers: Offer[]
  sort: {
    key: OffersSortKey
    order: SortOrder
  }
  selectedIds: string[]
  isAllSelected: boolean
  isPartiallySelected: boolean
  onSelectAll: () => void
  onToggleSelect: (id: string) => void
  onRequestSort: (key: OffersSortKey) => void
  currency: string
}

const headCells: Array<{ id: OffersSortKey | 'select' | 'actions'; label: string; isSortable?: boolean }> = [
  { id: 'select', label: '', isSortable: false },
  { id: 'name', label: 'Название оффера', isSortable: true },
  { id: 'platforms', label: 'Площадки', isSortable: true },
  { id: 'launchDate', label: 'Дата запуска', isSortable: true },
  { id: 'balance', label: 'Баланс', isSortable: true },
  { id: 'spent', label: 'Расход', isSortable: true },
  { id: 'status', label: 'Статус', isSortable: true },
  { id: 'actions', label: '', isSortable: false },
]

export const OffersTable = ({
  offers,
  sort,
  selectedIds,
  isAllSelected,
  isPartiallySelected,
  onSelectAll,
  onToggleSelect,
  onRequestSort,
  currency,
}: OffersTableProps) => (
  <TableContainer
    component={Paper}
    variant="outlined"
    sx={{
      borderRadius: 1,
      borderColor: 'rgba(148, 163, 184, 0.2)',
      boxShadow: '0 18px 45px -28px rgba(15, 23, 42, 0.35)',
      width: '100%',
      maxWidth: '100%',
      overflowX: 'auto',
    }}
  >
    <Table
      sx={{
        minWidth: 720,
      }}
    >
      <TableHead
        sx={{
          '& th': {
            backgroundColor: '#F8FAFC',
            borderBottom: 'none',
            fontSize: 12,
            fontWeight: 600,
            color: 'text.secondary',
            textTransform: 'uppercase',
          },
        }}
      >
        <TableRow>
          {headCells.map((headCell) => (
            <TableCell
              key={headCell.id}
              padding={headCell.id === 'select' ? 'checkbox' : headCell.id === 'actions' ? 'checkbox' : 'normal'}
              align={headCell.id === 'actions' ? 'right' : 'left'}
            >
              {headCell.id === 'select' ? (
                <Checkbox
                  indeterminate={isPartiallySelected}
                  checked={isAllSelected}
                  onChange={onSelectAll}
                  inputProps={{ 'aria-label': 'Выбрать все офферы' }}
                />
              ) : headCell.id === 'actions' ? (
                <Typography component="span" />
              ) : headCell.isSortable ? (
                <TableSortLabel
                  active={sort.key === headCell.id}
                  direction={sort.key === headCell.id ? sort.order : 'asc'}
                  onClick={() => onRequestSort(headCell.id as OffersSortKey)}
                  sx={{ fontWeight: 600 }}
                >
                  {headCell.label}
                </TableSortLabel>
              ) : (
                headCell.label
              )}
            </TableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {offers.map((offer) => {
          const isSelected = selectedIds.includes(offer.id)

          return (
            <TableRow
              key={offer.id}
              hover
              selected={isSelected}
              sx={{
                '&:not(:last-of-type) td': {
                  borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
                },
                '&.Mui-selected': {
                  backgroundColor: 'rgba(59, 130, 246, 0.08)',
                  '&:hover': {
                    backgroundColor: 'rgba(59, 130, 246, 0.12)',
                  },
                },
              }}
            >
              <TableCell padding="checkbox">
                <Checkbox
                  checked={isSelected}
                  onChange={() => onToggleSelect(offer.id)}
                  inputProps={{ 'aria-label': `Выбрать ${offer.name}` }}
                />
              </TableCell>
              <TableCell>
                <Typography variant="body1" fontWeight={600}>
                  {offer.name}
                </Typography>
              </TableCell>
              <TableCell>
                <PlatformBadges platforms={offer.platforms} />
              </TableCell>
              <TableCell>
                <Typography variant="body2">{formatDate(offer.launchDate)}</Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body2" fontWeight={600}>
                  {formatCurrency(offer.balance, currency)}
                </Typography>
              </TableCell>
              <TableCell>
                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="body2">{formatCurrency(offer.spent, currency)}</Typography>
                  {offer.spent > offer.balance && (
                    <Typography variant="caption" color="error">
                      превысил
                    </Typography>
                  )}
                </Box>
              </TableCell>
              <TableCell>
                <StatusChip status={offer.status} />
              </TableCell>
              <TableCell padding="checkbox" align="right">
                <IconButton aria-label={`Опции для ${offer.name}`} size="small">
                  <MoreVertIcon fontSize="small" />
                </IconButton>
              </TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  </TableContainer>
)


