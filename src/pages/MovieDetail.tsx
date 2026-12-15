import { Link, useParams } from 'react-router-dom'
import { useMovies } from '../hooks/useMovies'

function MovieDetail() {
  const { id } = useParams()
  const { movies, loading, error } = useMovies()

  if (loading) return <p>Loading movie...</p>
  if (error) return <p role="alert">Something went wrong: {error}</p>

  const movie = movies.find((m) => m.id === Number(id))

  if (!movie) {
    return (
      <section>
        <h1>Movie not found</h1>
        <Link to="/movies">Back to movies</Link>
      </section>
    )
  }

  return (
    <section>
      <h1>{movie.title}</h1>
      <p>Director: {movie.director}</p>
      <p>Year: {movie.year}</p>
      <p>Genre: {movie.genre}</p>
      <p>Rating: {movie.rating}</p>
      <p>Status: {movie.status}</p>
      {movie.notes && <p>Notes: {movie.notes}</p>}
      <Link to="/movies">Back to movies</Link>
    </section>
  )
}

export default MovieDetail