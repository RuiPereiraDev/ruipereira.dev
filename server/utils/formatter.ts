const metricUnits = ['k', 'M', 'G', 'T', 'P', 'E', 'Z', 'Y'].map((prefix, i) => ({
    prefix, limit: Math.pow(1000, i + 1)
}))

export function formatMetric(n: number): string {
    if (!Number.isFinite(n) || n === 0) return '0'
    const absN = Math.abs(n)
    const sign = n < 0 ? '-' : ''

    for (let i = metricUnits.length - 1; i >= 0; i--) {
        const unit = metricUnits[i]
        if (!unit || absN < unit.limit) continue

        const scaledN = absN / unit.limit
        if (scaledN < 10) {
            // For "small" numbers, display one decimal digit unless it is 0.
            const oneDecimalN = scaledN.toFixed(1)
            if (!oneDecimalN.endsWith('0')) {
                return `${sign}${oneDecimalN}${unit.prefix}`
            }
        }

        const roundedN = Math.round(scaledN)
        const nextUnit = metricUnits[i + 1]
        if (roundedN >= 1000 && nextUnit) {
            return `${sign}1${nextUnit.prefix}`
        }
        return `${sign}${roundedN}${unit.prefix}`
    }

    return `${n}`
}
