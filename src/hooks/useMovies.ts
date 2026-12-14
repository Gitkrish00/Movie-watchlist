import { useEffect, useState } from 'react'
import type { Movie } from '../types/movie'
import { getMovies } from '../services/movieService'

export function useMovies() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getMovies()
      .then(setMovies)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return { movies, loading, error }
}