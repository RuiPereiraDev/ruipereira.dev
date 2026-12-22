import {
    cachedBStatsServers,
    collectPluginBStats,
    defineBadgeEventHandler,
    getPluginsConfig,
    sumSettled
} from '~~/server/utils/badges'
import { formatMetric } from '~~/server/utils/formatter'

export default defineBadgeEventHandler(async (event) => {
    const plugins = getPluginsConfig(event)
    const requests = Object.values(plugins).flatMap(pluginConfig =>
        collectPluginBStats(event, pluginConfig, cachedBStatsServers)
    )
    const { total, succeeded, attempted } = await sumSettled(requests)

    if (attempted > 0 && succeeded === 0) {
        return { status: 'error', color: 'red', noCache: true }
    }

    return { status: formatMetric(total), color: 'blue' }
}, { label: 'servers', maxAge: 60 * 30 })
