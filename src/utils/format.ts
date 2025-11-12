const currencyFormatters: Record<string, Intl.NumberFormat> = {
  RUB: new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
  USD: new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
  EUR: new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
}

const compactNumberFormatter = new Intl.NumberFormat('ru-RU', {
  notation: 'compact',
  maximumFractionDigits: 1,
})

const percentFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'percent',
  maximumFractionDigits: 1,
})

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
})

export const formatCurrency = (value: number, currency: string = 'RUB') => {
  const formatter = currencyFormatters[currency.toUpperCase()] ?? currencyFormatters.RUB
  return formatter.format(value)
}
export const formatNumber = (value: number) => compactNumberFormatter.format(value)
export const formatPercentChange = (value: number) => percentFormatter.format(value / 100)
export const formatDate = (value: string | number | Date) => dateFormatter.format(new Date(value))
export const formatDecimal = (value: number, fractionDigits = 2) =>
  value.toLocaleString('ru-RU', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  })


