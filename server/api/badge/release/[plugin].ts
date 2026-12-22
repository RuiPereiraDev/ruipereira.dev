import {
    cachedGitHubRelease,
    defineBadgeEventHandler,
    getPluginConfig
} from '~~/server/utils/badges'

export default defineBadgeEventHandler(async (event) => {
    const pluginConfig = getPluginConfig(event)
    if (!pluginConfig) {
        return { status: 'invalid', color: 'red', statusCode: 400, noCache: true }
    }

    if (!pluginConfig.githubRepo) {
        return { status: 'unknown', color: 'blue', noCache: true }
    }

    try {
        const release = await cachedGitHubRelease(event, pluginConfig.githubRepo)
        return { status: release, color: 'blue' }
    } catch {
        return { status: 'error', color: 'red', noCache: true }
    }
}, { label: 'release', maxAge: 60 * 60 })
