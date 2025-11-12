import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from '../../store'
import type { Offer, OfferStatus } from '../../types'

export const selectOffersState = (state: RootState) => state.offers

export const selectOffersStatus = (state: RootState) => selectOffersState(state).status
export const selectOffersError = (state: RootState) => selectOffersState(state).error
export const selectSelectedOfferIds = (state: RootState) => selectOffersState(state).selectedIds
export const selectCurrentSort = (state: RootState) => selectOffersState(state).sort

const statusOrder: Record<OfferStatus, number> = {
  active: 1,
  paused: 2,
  stopped: 3,
}

const getPlatformKey = (offer: Offer) =>
  offer.platforms.map((platform) => platform.name.toLowerCase()).join(',')

const compareString = (a: string, b: string) => a.localeCompare(b, 'ru', { sensitivity: 'base' })
const compareNumber = (a: number, b: number) => a - b

export const selectSortedOffers = createSelector(
  selectOffersState,
  ({ items, sort }) => {
    const sorted = [...items]

    sorted.sort((a, b) => {
      const direction = sort.order === 'asc' ? 1 : -1

      switch (sort.key) {
        case 'name':
          return compareString(a.name, b.name) * direction
        case 'launchDate':
          return compareNumber(
            new Date(a.launchDate).getTime(),
            new Date(b.launchDate).getTime(),
          ) * direction
        case 'balance':
          return compareNumber(a.balance, b.balance) * direction
        case 'spent':
          return compareNumber(a.spent, b.spent) * direction
        case 'status':
          return compareNumber(statusOrder[a.status], statusOrder[b.status]) * direction
        case 'platforms':
          return compareString(getPlatformKey(a), getPlatformKey(b)) * direction
        default:
          return 0
      }
    })

    return sorted
  },
)

export const selectIsAllSelected = createSelector(
  selectOffersState,
  ({ items, selectedIds }) => items.length > 0 && selectedIds.length === items.length,
)

export const selectIsPartiallySelected = createSelector(
  selectOffersState,
  ({ items, selectedIds }) =>
    selectedIds.length > 0 && selectedIds.length < items.length,
)


