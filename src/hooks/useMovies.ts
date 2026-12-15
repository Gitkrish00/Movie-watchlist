import { useEffect } from 'react'
import { useMovieStore } from '../store/movieStore'

export function useMovies() {
  const movies = useMovieStore((state) => state.movies)
  const loaded = useMovieStore((state) => state.loaded)
  const error = useMovieStore((state) => state.error)
  const loadMovies = useMovieStore((state) => state.loadMovies)

  useEffect(() => {
    loadMovies()
  }, [loadMovies])

  return { movies, loading: !loaded && !error, error }
}