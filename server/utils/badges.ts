import { badgen } from 'badgen'
import type { EventHandler, EventHandlerRequest, H3Event } from 'h3'

function assertFiniteNumber(value: unknown, source: string): number {
    if (typeof value !== 'number' || !Number.isFinite(value)) {
        throw new Error(`Invalid numeric value received from ${source}`)
    }
    return value
}

export const cachedBStatsPlayers = defineCachedFunction(async (_: H3Event, pluginID: number): Promise<number> => {
    const response = await apiFetch<number[][]>(`https://bstats.org/api/v1/plugins/${pluginID}/charts/players/data?maxElements=1`)
    return assertFiniteNumber(response?.[0]?.[1], 'bStats players')
}, { name: 'bStats/players', getKey: (_: H3Event, pluginID: number) => pluginID.toString(), maxAge: 60 * 30 })

export const cachedBStatsServers = defineCachedFunction(async (_: H3Event, pluginID: number): Promise<number> => {
    const response = await apiFetch<number[][]>(`https://bstats.org/api/v1/plugins/${pluginID}/charts/servers/data?maxElements=1`)
    return assertFiniteNumber(response?.[0]?.[1], 'bStats servers')
}, { name: 'bStats/servers', getKey: (_: H3Event, pluginID: number) => pluginID.toString(), maxAge: 60 * 30 })

export const cachedSpigotDownloads = defineCachedFunction(async (_: H3Event, pluginID: number): Promise<number> => {
    const plugin = await apiFetch<SpigotPlugin>(`https://api.spigotmc.org/simple/0.2/index.php?action=getResource&id=${pluginID}`)
    return assertFiniteNumber(Number.parseInt(plugin?.stats?.downloads ?? '', 10), 'Spigot downloads')
}, { name: 'spigot/downloads', getKey: (_: H3Event, pluginID: number) => pluginID.toString(), maxAge: 60 * 60 })

export const cachedHangarDownloads = defineCachedFunction(async (_: H3Event, pluginID: string): Promise<number> => {
    const plugin = await apiFetch<HangarPlugin>(`https://hangar.papermc.io/api/v1/projects/${pluginID}`)
    return assertFiniteNumber(plugin?.stats?.downloads, 'Hangar downloads')
}, { name: 'hangar/downloads', getKey: (_: H3Event, pluginID: string) => pluginID, maxAge: 60 * 60 })

export const cachedModrinthDownloads = defineCachedFunction(async (_: H3Event, pluginID: string): Promise<number> => {
    const plugin = await apiFetch<ModrinthProject>(`https://api.modrinth.com/v2/project/${pluginID}`)
    return assertFiniteNumber(plugin?.downloads, 'Modrinth downloads')
}, { name: 'modrinth/downloads', getKey: (_: H3Event, pluginID: string) => pluginID, maxAge: 60 * 60 })

export const cachedGitHubDownloads = defineCachedFunction(async (event: H3Event, repository: string): Promise<number> => {
    const perPage = 100
    const maxPages = 10
    let downloads = 0

    for (let page = 1; page <= maxPages; page++) {
        const releases = await githubFetch<GitHubRelease[]>(event, `/repos/${repository}/releases?per_page=${perPage}&page=${page}`)
        if (!Array.isArray(releases)) {
            throw new Error('Invalid releases payload received from GitHub')
        }

        for (const release of releases) {
            for (const asset of release.assets ?? []) {
                if (typeof asset.download_count === 'number' && Number.isFinite(asset.download_count)) {
                    downloads += asset.download_count
                }
            }
        }

        if (releases.length < perPage) {
            break
        }
    }

    return downloads
}, { name: 'github/downloads', getKey: (_: H3Event, repository: string) => repository, maxAge: 60 * 60 })

export const cachedGitHubRelease = defineCachedFunction(async (event: H3Event, repository: string): Promise<string> => {
    const release = await githubFetch<GitHubRelease>(event, `/repos/${repository}/releases/latest`)
    const version = release?.name?.trim() || release?.tag_name?.trim()
    if (!version) {
        throw new Error('Missing release name and tag_name from GitHub')
    }
    return version
}, { name: 'github/release', getKey: (_: H3Event, repository: string) => repository, maxAge: 60 * 60 })

export const cachedDiscordCount = defineCachedFunction(async (_: H3Event, guildID: string): Promise<number> => {
    const data = await apiFetch<DiscordGuild>(`https://discord.com/api/v10/guilds/${guildID}/widget.json`)
    return assertFiniteNumber(data?.presence_count, 'Discord presence_count')
}, { name: 'discord/count', getKey: (_: H3Event, guildID: string) => guildID, maxAge: 60 * 10 })

export function getPluginsConfig(event: H3Event): Record<string, PluginConfig> {
    return useRuntimeConfig(event).plugins as Record<string, PluginConfig>
}

export function getPluginConfig(event: H3Event): PluginConfig | undefined {
    const plugins = getPluginsConfig(event)
    const plugin = getRouterParam(event, 'plugin')
    if (!plugin || !Object.hasOwn(plugins, plugin)) {
        return undefined
    }
    return plugins[plugin]
}

export function collectPluginDownloads(event: H3Event, pluginConfig: PluginConfig): Promise<number>[] {
    const requests: Promise<number>[] = []
    if (pluginConfig.spigotID !== undefined) {
        requests.push(cachedSpigotDownloads(event, pluginConfig.spigotID))
    }
    if (pluginConfig.hangarID !== undefined) {
        requests.push(cachedHangarDownloads(event, pluginConfig.hangarID))
    }
    if (pluginConfig.modrinthID !== undefined) {
        requests.push(cachedModrinthDownloads(event, pluginConfig.modrinthID))
    }
    if (pluginConfig.githubRepo !== undefined) {
        requests.push(cachedGitHubDownloads(event, pluginConfig.githubRepo))
    }
    return requests
}

export function collectPluginBStats(
    event: H3Event,
    pluginConfig: PluginConfig,
    fetcher: (event: H3Event, id: number) => Promise<number>
): Promise<number>[] {
    const requests: Promise<number>[] = []
    for (const bStatsID of pluginConfig.bStats ?? []) {
        requests.push(fetcher(event, bStatsID))
    }
    return requests
}

export async function sumSettled(
    requests: Promise<number>[]
): Promise<{ total: number; succeeded: number; attempted: number }> {
    const results = await Promise.allSettled(requests)
    let total = 0
    let succeeded = 0

    for (const result of results) {
        if (result.status === 'fulfilled' && Number.isFinite(result.value)) {
            total += result.value
            succeeded += 1
        }
    }

    return { total, succeeded, attempted: results.length }
}

export interface BadgeResult {
    label?: string
    status: string
    color: string
    statusCode?: number
    noCache?: boolean
}

export interface BadgeHandlerOptions {
    label: string
    maxAge: number
}

const NO_CACHE_HEADER = 'no-cache, no-store, must-revalidate'
const SVG_CONTENT_TYPE = 'image/svg+xml; charset=utf-8'

export const defineBadgeEventHandler = <T extends EventHandlerRequest>(
    handler: (event: H3Event<T>) => Promise<BadgeResult> | BadgeResult,
    options: BadgeHandlerOptions
): EventHandler<T, Promise<string>> => defineEventHandler<T>(async (event) => {
    setResponseHeader(event, 'content-type', SVG_CONTENT_TYPE)
    try {
        const result = await handler(event)
        const statusCode = result.statusCode ?? 200
        setResponseStatus(event, statusCode)
        setResponseHeader(
            event,
            'cache-control',
            result.noCache || statusCode >= 400
                ? NO_CACHE_HEADER
                : `public, must-revalidate, proxy-revalidate, max-age=${options.maxAge}`
        )
        return badgen({
            label: result.label ?? options.label,
            status: result.status,
            color: result.color
        })
    } catch (err) {
        console.error(`[badge:${options.label}] unhandled error:`, err)
        setResponseStatus(event, 500)
        setResponseHeader(event, 'cache-control', NO_CACHE_HEADER)
        return badgen({
            label: options.label,
            status: 'error',
            color: 'red'
        })
    }
})
