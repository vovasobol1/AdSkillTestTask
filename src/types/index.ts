export type MetricChangeType = 'increase' | 'decrease'

export type MetricKey = 'expenses' | 'clicks' | 'cpc' | 'cpa'

export interface MetricChange {
  value: number
  type: MetricChangeType
  previousValue?: number
}

export interface Metric {
  id: MetricKey
  label: string
  value: number
  change?: MetricChange
}

export interface MetricsState {
  items: Metric[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

export type OfferStatus = 'active' | 'paused' | 'stopped'

export interface OfferPlatform {
  id: string
  name: string
  color: string
}

export interface Offer {
  id: string
  name: string
  status: OfferStatus
  launchDate: string
  balance: number
  spent: number
  platforms: OfferPlatform[]
}

export type OffersSortKey = 'name' | 'launchDate' | 'balance' | 'spent' | 'status' | 'platforms'

export type SortOrder = 'asc' | 'desc'

export interface OffersState {
  items: Offer[]
  selectedIds: string[]
  sort: {
    key: OffersSortKey
    order: SortOrder
  }
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}


