import { useEffect, useMemo, useState } from 'react'
import {
  Box,
  CssBaseline,
  Drawer,
  Stack,
} from '@mui/material'
import useMediaQuery from '@mui/material/useMediaQuery'
import { ThemeProvider, useTheme } from '@mui/material/styles'
import { useAppDispatch, useAppSelector } from './store/hooks'
import { fetchMetrics } from './features/metrics/metricsSlice'
import {
  clearSelection,
  fetchOffers,
  setSort,
  setSelection,
  toggleSelect,
} from './features/offers/offersSlice'
import { MetricsOverview } from './components/metrics/MetricsOverview'
import { theme } from './theme'
import {
  selectCurrentSort,
  selectOffersError,
  selectOffersStatus,
  selectSelectedOfferIds,
  selectSortedOffers,
} from './features/offers/selectors'
import { selectMetrics, selectMetricsError, selectMetricsStatus } from './features/metrics/selectors'
import { OffersList } from './components/offers/OffersList'
import { Sidebar, SidebarContent } from './components/layout/Sidebar'
import { TopBar } from './components/layout/TopBar'
import {
  FiltersBar,
  type CurrencyValue,
  type DateRangeValue,
  type OfferFilterValue,
  type PlatformFilterValue,
} from './components/dashboard/FiltersBar'
import type { OfferPlatform } from './types'

function App() {
  const dispatch = useAppDispatch()
  const themeInstance = useTheme()
  const isLgUp = useMediaQuery(themeInstance.breakpoints.up('lg'))

  const metrics = useAppSelector(selectMetrics)
  const metricsStatus = useAppSelector(selectMetricsStatus)
  const metricsError = useAppSelector(selectMetricsError)

  const offers = useAppSelector(selectSortedOffers)
  const offersStatus = useAppSelector(selectOffersStatus)
  const offersError = useAppSelector(selectOffersError)
  const selectedIds = useAppSelector(selectSelectedOfferIds)
  const sort = useAppSelector(selectCurrentSort)

  const [selectedDateRange, setSelectedDateRange] = useState<DateRangeValue>('all')
  const [offersFilter, setOffersFilter] = useState<OfferFilterValue>('all')
  const [currency, setCurrency] = useState<CurrencyValue>('USD')
  const [platform, setPlatform] = useState<PlatformFilterValue>('all')
  const [isSidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    void dispatch(fetchMetrics())
    void dispatch(fetchOffers())
  }, [dispatch])

  const isMetricsLoading = metricsStatus === 'loading'
  const isOffersLoading = offersStatus === 'loading'

  useEffect(() => {
    if (isLgUp) {
      setSidebarOpen(false)
    }
  }, [isLgUp])

  const filteredOffers = useMemo(() => {
    if (offers.length === 0) {
      return []
    }

    const now = new Date()
    const threshold = new Date(now)

    if (selectedDateRange !== 'all') {
      switch (selectedDateRange) {
        case 'week':
          threshold.setDate(now.getDate() - 7)
          break
        case 'month':
          threshold.setMonth(now.getMonth() - 1)
          break
        case 'quarter':
          threshold.setMonth(now.getMonth() - 3)
          break
        default:
          break
      }
    }

    const thresholdTime = selectedDateRange === 'all' ? Number.NEGATIVE_INFINITY : threshold.getTime()

    return offers.filter((offer) => {
      const matchesStatus = offersFilter === 'all' || offer.status === offersFilter
      const matchesPlatform =
        platform === 'all' ||
        offer.platforms.some((platformItem: OfferPlatform) => platformItem.id === platform)
      const offerTime = new Date(offer.launchDate).getTime()
      const matchesDate = Number.isNaN(offerTime) ? true : offerTime >= thresholdTime

      return matchesStatus && matchesPlatform && matchesDate
    })
  }, [offers, offersFilter, platform, selectedDateRange])

  const filteredOfferIds = useMemo<string[]>(() => filteredOffers.map((offer) => offer.id), [filteredOffers])

  const selectedOffers = useMemo(
    () => filteredOffers.filter((offer) => selectedIds.includes(offer.id)),
    [filteredOffers, selectedIds],
  )

  const selectedFilteredIds = useMemo(
    () => filteredOfferIds.filter((id: string) => selectedIds.includes(id)),
    [filteredOfferIds, selectedIds],
  )

  const isAllFilteredSelected = filteredOffers.length > 0 && selectedFilteredIds.length === filteredOffers.length
  const isFilteredPartiallySelected =
    selectedFilteredIds.length > 0 && selectedFilteredIds.length < filteredOffers.length

  const handleSelectAllFiltered = () => {
    if (isAllFilteredSelected) {
      const remaining = selectedIds.filter((id: string) => !filteredOfferIds.includes(id))
      dispatch(setSelection(remaining))
      return
    }

    const combinedIds = Array.from(new Set([...selectedIds, ...filteredOfferIds]))
    dispatch(setSelection(combinedIds))
  }

  const handleSelectOffer = (id: string) => {
    if (selectedIds.length === 1 && selectedIds[0] === id) {
      return
    }
    dispatch(clearSelection())
    dispatch(toggleSelect(id))
  }

  const handleExport = (format: string) => {
    console.info(`Export requested: ${format}`)
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default', display: 'flex' }}>
        {isLgUp ? (
          <Sidebar offers={offers} selectedIds={selectedIds} onSelectOffer={handleSelectOffer} />
        ) : (
          <Drawer
            open={isSidebarOpen}
            onClose={() => setSidebarOpen(false)}
            ModalProps={{ keepMounted: true }}
            PaperProps={{
              sx: {
                width: 240,
                bgcolor: '#FBFCFE',
                p: 2.5,
                boxSizing: 'border-box',
              },
            }}
          >
            <SidebarContent
              offers={offers}
              selectedIds={selectedIds}
              onSelectOffer={handleSelectOffer}
              onNavigate={() => setSidebarOpen(false)}
            />
          </Drawer>
        )}

        <Box
          sx={{
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
          }}
        >
          <TopBar
            userName="Сергей"
            onMenuClick={() => {
              if (!isLgUp) {
                setSidebarOpen(true)
              }
            }}
          />

          <Box
            component="main"
            sx={{
              flexGrow: 1,
              px: { xs: 1.5, sm: 2.5, lg: 4 },
              py: { xs: 2, sm: 3, lg: 4 },
              backgroundColor: 'background.default',
            }}
          >
            <Stack spacing={{ xs: 2, md: 3 }}>
              <FiltersBar
                dateRange={selectedDateRange}
                onDateRangeChange={setSelectedDateRange}
                offerFilter={offersFilter}
                onOfferFilterChange={setOffersFilter}
                currency={currency}
                onCurrencyChange={setCurrency}
                platform={platform}
                onPlatformChange={setPlatform}
                onExport={handleExport}
              />

              <MetricsOverview
                metrics={metrics}
                isLoading={isMetricsLoading}
                error={metricsError}
                currency={currency}
              />

              <OffersList
                offers={filteredOffers}
                isLoading={isOffersLoading}
                error={offersError}
                sort={sort}
                selectedIds={selectedIds}
                isAllSelected={isAllFilteredSelected}
                isPartiallySelected={isFilteredPartiallySelected}
                onSelectAll={handleSelectAllFiltered}
                onToggleSelect={(id) => dispatch(toggleSelect(id))}
                onRequestSort={(key) => dispatch(setSort(key))}
                currency={currency}
                selectedOffers={selectedOffers}
              />
            </Stack>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default App
