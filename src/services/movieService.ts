import type { Movie } from '../types/movie'

export type MovieInput = Omit<Movie, 'id'>

const DATA_URL = `${import.meta.env.BASE_URL}data/movies.json`

function delay(ms = 300): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function getMovies(): Promise<Movie[]> {
  // await delay(3000)
  const response = await fetch(DATA_URL)

  if (!response.ok) {
    throw new Error(`Failed to load movies (status ${response.status})`)
  }

  try {
    const data: Movie[] = await response.json()
    return data
  } catch {
    throw new Error('The movie data could not be read. Please try again later.')
  }
}

export async function createMovie(input: MovieInput, id: number): Promise<Movie> {
  await delay()
  return { id, ...input }
}

export async function updateMovie(movie: Movie): Promise<Movie> {
  await delay()
  return movie
}

export async function removeMovie(id: number): Promise<number> {
  await delay()
  return id
}