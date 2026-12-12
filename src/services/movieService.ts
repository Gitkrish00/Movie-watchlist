import type { Movie } from '../types/movie'

const DATA_URL = `${import.meta.env.BASE_URL}data/movies.json`

export async function getMovies(): Promise<Movie[]> {
  const response = await fetch(DATA_URL)

  if (!response.ok) {
    throw new Error(`Failed to load movies (status ${response.status})`)
  }

  const data: Movie[] = await response.json()
  return data
}