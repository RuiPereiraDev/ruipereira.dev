import {
    cachedBStatsServers,
    collectPluginBStats,
    defineBadgeEventHandler,
    getPluginConfig,
    sumSettled
} from '~~/server/utils/badges'
import { formatMetric } from '~~/server/utils/formatter'

export default defineBadgeEventHandler(async (event) => {
    const pluginConfig = getPluginConfig(event)
    if (!pluginConfig) {
        return { status: 'invalid', color: 'red', statusCode: 400, noCache: true }
    }

    const requests = collectPluginBStats(event, pluginConfig, cachedBStatsServers)
    const { total, succeeded, attempted } = await sumSettled(requests)

    if (attempted > 0 && succeeded === 0) {
        return { status: 'error', color: 'red', noCache: true }
    }

    return { status: formatMetric(total), color: 'blue' }
}, { label: 'servers', maxAge: 60 * 30 })
