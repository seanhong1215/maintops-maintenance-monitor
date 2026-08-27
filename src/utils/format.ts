export const currencyFormatter = new Intl.NumberFormat('zh-TW', {
  style: 'currency',
  currency: 'TWD',
  maximumFractionDigits: 0,
})

export function formatCurrency(value: unknown) {
  const numberValue = Number(value)

  if (!Number.isFinite(numberValue)) {
    return '-'
  }

  return currencyFormatter.format(numberValue)
}

export function formatDuration(ms: number) {
  if (ms < 60_000) {
    return `${Math.round(ms / 1000)} 秒`
  }

  return `${Math.round(ms / 60_000)} 分`
}

export function formatPercent(value: number) {
  return `${Math.round(value * 100)}%`
}
