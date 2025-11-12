import { Alert, Button, Paper, Skeleton, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import Grid from '@mui/material/GridLegacy'
import type { Offer, OffersSortKey, SortOrder } from '../../types'
import { OfferCard } from './OfferCard'
import { OffersTable } from './OffersTable'
import { SelectedOffersDetails } from './SelectedOffersDetails'

interface OffersListProps {
  offers: Offer[]
  isLoading: boolean
  error?: string | null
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
  selectedOffers: Offer[]
}

export const OffersList = ({
  offers,
  isLoading,
  error,
  sort,
  selectedIds,
  isAllSelected,
  isPartiallySelected,
  onSelectAll,
  onToggleSelect,
  onRequestSort,
  currency,
  selectedOffers,
}: OffersListProps) => {
  const theme = useTheme()
  const isCompact = useMediaQuery(theme.breakpoints.down('lg'))

  if (isLoading) {
    if (isCompact) {
      return (
        <Grid container spacing={2}>
          {Array.from({ length: 4 }).map((_, index) => (
            <Grid key={index} item xs={12}>
              <Skeleton variant="rounded" height={180} />
            </Grid>
          ))}
        </Grid>
      )
    }

    return (
      <Stack spacing={2}>
        <Skeleton variant="rounded" height={56} />
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} variant="rounded" height={52} />
        ))}
      </Stack>
    )
  }

  if (error) {
    return (
      <Alert severity="error" variant="outlined">
        {error}
      </Alert>
    )
  }

  if (offers.length === 0) {
    return (
      <Stack spacing={1} alignItems="center" py={6}>
        <Typography variant="h6">Нет офферов</Typography>
        <Typography variant="body2" color="text.secondary">
          Добавьте новые офферы, чтобы увидеть статистику.
        </Typography>
      </Stack>
    )
  }

  if (isCompact) {
    return (
      <Stack spacing={2.5}>
        <Grid container spacing={2}>
          {offers.map((offer) => (
            <Grid key={offer.id} item xs={12}>
              <OfferCard
                offer={offer}
                selected={selectedIds.includes(offer.id)}
                onToggle={onToggleSelect}
                currency={currency}
              />
            </Grid>
          ))}
        </Grid>
        {selectedOffers.length > 0 && <SelectedOffersDetails offers={selectedOffers} currency={currency} />}
      </Stack>
    )
  }

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2.5, md: 3 },
        borderRadius: 1,
        backgroundColor: '#FFFFFF',
        boxShadow: '0 18px 45px -24px rgba(15, 23, 42, 0.25)',
      }}
    >
      <Stack spacing={3}>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Stack spacing={0.5}>
            <Typography variant="h6" fontWeight={700}>
              Офферы
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {offers.length} кампаний • выбрано {selectedOffers.length}
            </Typography>
          </Stack>
          <Button variant="outlined" size="small">
            Экспорт
          </Button>
        </Stack>

        <OffersTable
          offers={offers}
          sort={sort}
          selectedIds={selectedIds}
          isAllSelected={isAllSelected}
          isPartiallySelected={isPartiallySelected}
          onSelectAll={onSelectAll}
          onToggleSelect={onToggleSelect}
          onRequestSort={onRequestSort}
          currency={currency}
        />

        {selectedOffers.length > 0 && <SelectedOffersDetails offers={selectedOffers} currency={currency} />}
      </Stack>
    </Paper>
  )
}
