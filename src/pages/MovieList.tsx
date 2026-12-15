import { useMovies } from '../hooks/useMovies'
import MovieCard from '../components/MovieCard'

function MovieList() {
  const { movies, loading, error } = useMovies()

  if (loading) return <p>Loading movies...</p>
  if (error) return <p role="alert">Something went wrong: {error}</p>
  if (movies.length === 0) return <p>No movies found.</p>

  return (
    <section>
      <h1>All movies</h1>
      <div className="movie-grd">
        {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
      </div>
    </section>
  )
}

export default MovieList