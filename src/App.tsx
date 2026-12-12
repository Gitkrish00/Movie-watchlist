import { useEffect, useState } from 'react'
import type { Movie } from './types/movie'
import { getMovies } from './services/movieService'

function App() {
  const [movies, setMovies] = useState<Movie[]>([])

  useEffect(() => {
    getMovies().then(setMovies)
  }, [])

  return (
    <div>
      <h1>Movie Watchlist</h1>
      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            {movie.title} ({movie.year})
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App