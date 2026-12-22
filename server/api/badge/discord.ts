import { cachedDiscordCount, defineBadgeEventHandler } from '~~/server/utils/badges'
import { formatMetric } from '~~/server/utils/formatter'

export default defineBadgeEventHandler(async (event) => {
    const guildID = useRuntimeConfig(event).guildID
    if (!guildID) {
        return { status: 'error', color: 'red', noCache: true }
    }

    try {
        const online = await cachedDiscordCount(event, guildID)
        return { status: `${formatMetric(online)} online`, color: 'green' }
    } catch {
        return { status: 'error', color: 'red', noCache: true }
    }
}, { label: 'discord', maxAge: 60 * 10 })
