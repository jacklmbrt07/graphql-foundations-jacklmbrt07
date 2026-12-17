export type CreateMovieDTO = {
    title: string
    originalTitle: string
    overview: string
    tagline: string
    runtime: string
    releaseDate: string
    revenue: number
    posterPath: string
    tmdbId?: string
    id?: string
}