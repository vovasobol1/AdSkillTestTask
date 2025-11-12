import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { fetchOffersMock } from '../../data'
import type { Offer, OffersSortKey, OffersState, SortOrder } from '../../types'

const initialState: OffersState = {
  items: [],
  selectedIds: [],
  sort: {
    key: 'name',
    order: 'asc',
  },
  status: 'idle',
  error: null,
}

export const fetchOffers = createAsyncThunk<Offer[]>(
  'offers/fetchOffers',
  async () => await fetchOffersMock(),
)

const offersSlice = createSlice({
  name: 'offers',
  initialState,
  reducers: {
    toggleSelect(state, action: PayloadAction<string>) {
      const id = action.payload
      const exists = state.selectedIds.includes(id)
      state.selectedIds = exists
        ? state.selectedIds.filter((selectedId) => selectedId !== id)
        : [...state.selectedIds, id]
    },
    clearSelection(state) {
      state.selectedIds = []
    },
    setSelection(state, action: PayloadAction<string[]>) {
      state.selectedIds = action.payload
    },
    selectAll(state) {
      state.selectedIds = state.items.map((offer) => offer.id)
    },
    setSort(state, action: PayloadAction<OffersSortKey>) {
      const nextKey = action.payload
      const isSameKey = state.sort.key === nextKey
      const nextOrder: SortOrder = isSameKey && state.sort.order === 'asc' ? 'desc' : 'asc'

      state.sort = {
        key: nextKey,
        order: isSameKey ? nextOrder : 'asc',
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOffers.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchOffers.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchOffers.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message ?? 'Не удалось загрузить офферы'
      })
  },
})

export const { toggleSelect, clearSelection, selectAll, setSelection, setSort } = offersSlice.actions
export default offersSlice.reducer


