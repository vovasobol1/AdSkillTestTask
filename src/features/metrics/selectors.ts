import type { RootState } from '../../store'

export const selectMetricsState = (state: RootState) => state.metrics
export const selectMetrics = (state: RootState) => selectMetricsState(state).items
export const selectMetricsStatus = (state: RootState) => selectMetricsState(state).status
export const selectMetricsError = (state: RootState) => selectMetricsState(state).error


