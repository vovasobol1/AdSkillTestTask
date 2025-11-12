import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchMetricsMock } from '../../data'
import type { Metric, MetricKey, MetricsState } from '../../types'

const metricLabels: Record<MetricKey, string> = {
  expenses: 'Расходы',
  clicks: 'Клики',
  cpc: 'CPC',
  cpa: 'CPA',
}

const initialState: MetricsState = {
  items: [],
  status: 'idle',
  error: null,
}

export const fetchMetrics = createAsyncThunk<Metric[]>(
  'metrics/fetchMetrics',
  async () => {
    const raw = await fetchMetricsMock()
    const metrics = Object.entries(raw).map(([key, value]) => ({
      id: key as MetricKey,
      label: metricLabels[key as MetricKey],
      value: value.value,
      change: {
        value: value.change,
        type: value.changeType,
        previousValue: value.previousValue,
      },
    }))

    return metrics
  },
)

const metricsSlice = createSlice({
  name: 'metrics',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMetrics.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchMetrics.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchMetrics.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message ?? 'Не удалось загрузить метрики'
      })
  },
})

export default metricsSlice.reducer


