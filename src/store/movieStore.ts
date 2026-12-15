import { create } from 'zustand'
import type { Movie } from '../types/movie'
import type { MovieInput } from '../services/movieService'
import {
  createMovie,
  getMovies,
  removeMovie,
  updateMovie,
} from '../services/movieService'

interface MovieState {
  movies: Movie[]
  loaded: boolean
  requested: boolean
  error: string | null
  loadMovies: () => Promise<void>
  addMovie: (input: MovieInput) => Promise<Movie>
  editMovie: (movie: Movie) => Promise<void>
  deleteMovie: (id: number) => Promise<void>
}

export const useMovieStore = create<MovieState>((set, get) => ({
  movies: [],
  loaded: false,
  requested: false,
  error: null,

  loadMovies: async () => {
    if (get().requested) return
    set({ requested: true, error: null })
    try {
      const movies = await getMovies()
      set({ movies, loaded: true })
    } catch (err) {
      set({ error: (err as Error).message, requested: false })
    }
  },

  addMovie: async (input) => {
    const nextId = get().movies.reduce((max, m) => Math.max(max, m.id), 0) + 1
    const created = await createMovie(input, nextId)
    set((state) => ({ movies: [...state.movies, created] }))
    return created
  },

  editMovie: async (movie) => {
    const updated = await updateMovie(movie)
    set((state) => ({
      movies: state.movies.map((m) => (m.id === updated.id ? updated : m)),
    }))
  },

  deleteMovie: async (id) => {
    await removeMovie(id)
    set((state) => ({ movies: state.movies.filter((m) => m.id !== id) }))
  },
}))