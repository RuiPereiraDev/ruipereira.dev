import type { H3Event } from 'h3'

export function apiFetch<T>(
    url: string,
    options?: { headers?: Record<string, string> }
): Promise<T> {
    return $fetch<T>(url, {
        timeout: 8000,
        headers: {
            'User-Agent': 'ruipereira.dev',
            ...options?.headers
        }
    })
}

export function githubFetch<T>(event: H3Event, path: string): Promise<T> {
    const token = useRuntimeConfig(event).githubToken
    const headers: Record<string, string> = {
        Accept: 'application/vnd.github+json'
    }
    if (token) {
        headers.Authorization = `Bearer ${token}`
    }
    return apiFetch<T>(`https://api.github.com${path}`, { headers })
}
