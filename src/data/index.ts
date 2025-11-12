import mockData from './mock-data.json'
import type { MetricChangeType, MetricKey, Offer } from '../types'

interface RawMetric {
  value: number
  change: number
  changeType: MetricChangeType
  previousValue?: number
}

interface RawData {
  currentMetrics: Record<MetricKey, RawMetric>
  offers: Offer[]
}

const data = mockData as RawData

const delay = (ms: number) => new Promise((resolve) => {
  setTimeout(resolve, ms)
})

export const fetchOffersMock = async (): Promise<Offer[]> => {
  await delay(400)
  return data.offers
}

export const fetchMetricsMock = async (): Promise<Record<MetricKey, RawMetric>> => {
  await delay(300)
  return data.currentMetrics
}


