interface PluginConfig {
    bStats?: number[]
    spigotID?: number
    hangarID?: string
    modrinthID?: string
    githubRepo?: string
}

interface SpigotStats {
    downloads: string
}

interface SpigotPlugin {
    stats: SpigotStats
}

interface HangarStats {
    downloads: number
}

interface HangarPlugin {
    stats: HangarStats
}

interface ModrinthProject {
    downloads: number
}

interface GitHubAsset {
    download_count: number
}

interface GitHubRelease {
    name?: string | null
    tag_name: string
    assets: GitHubAsset[]
}

interface DiscordGuild {
    presence_count: number
}
