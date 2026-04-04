type UnsplashPhoto = {
    id: string
    urls: { raw: string; full: string; regular: string; small: string }
    alt_description: string | null
    user: { name: string; links: { html: string } }
}

type PexelsPhoto = {
    id: number
    src: { original: string; large2x: string; large: string; medium: string }
    alt: string
    photographer: string
    photographer_url: string
}

export type SiteImage = {
    src: string
    alt: string
    credit: string
    creditUrl: string
    provider: 'unsplash' | 'pexels'
}

const CACHE_TTL = 86400

async function fetchUnsplash(query: string): Promise<SiteImage | null> {
    const key = process.env.UNSPLASH_ACCESS_KEY
    if (!key) return null

    try {
        const res = await fetch(
            `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape`,
            {
                headers: { Authorization: `Client-ID ${key}` },
                next: { revalidate: CACHE_TTL },
            }
        )
        if (!res.ok) return null
        const data = await res.json()
        const photo: UnsplashPhoto | undefined = data.results?.[0]
        if (!photo) return null

        return {
            src: photo.urls.regular,
            alt: photo.alt_description || query,
            credit: photo.user.name,
            creditUrl: photo.user.links.html,
            provider: 'unsplash',
        }
    } catch {
        return null
    }
}

async function fetchPexels(query: string): Promise<SiteImage | null> {
    const key = process.env.PEXELS_API_KEY
    if (!key) return null

    try {
        const res = await fetch(
            `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape`,
            {
                headers: { Authorization: key },
                next: { revalidate: CACHE_TTL },
            }
        )
        if (!res.ok) return null
        const data = await res.json()
        const photo: PexelsPhoto | undefined = data.photos?.[0]
        if (!photo) return null

        return {
            src: photo.src.large2x,
            alt: photo.alt || query,
            credit: photo.photographer,
            creditUrl: photo.photographer_url,
            provider: 'pexels',
        }
    } catch {
        return null
    }
}

/** Fetch a professional image. Tries Unsplash first, falls back to Pexels. */
export async function getImage(query: string): Promise<SiteImage | null> {
    return (await fetchUnsplash(query)) ?? (await fetchPexels(query))
}

/** Fetch multiple images concurrently. */
export async function getImages(queries: string[]): Promise<(SiteImage | null)[]> {
    return Promise.all(queries.map(getImage))
}
