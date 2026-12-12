export type MovieStatus = 'want-to-watch' | 'Watching' | 'watched'

export interface Movie {
    id: number
    title: string
    director: string
    year: number
    genre: string
    rating: number
    status: MovieStatus
    notes: string
}