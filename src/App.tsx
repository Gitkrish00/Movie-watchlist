import { useMovies } from './hooks/useMovies'
import MovieCard from './components/MovieCard'


function App() {
  const { movies, loading, error } = useMovies()

  if (loading) return <p>Loading movies...</p>
  if (error) return <p role="alert">Something went wrong: {error}</p>
  if (movies.length === 0) return <p>No movies found.</p>

  return (
    <div>
      <h1>Movie Watchlist</h1>
      <div>
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
            
        ))}
      </div>
    </div>
  )
}

export default App