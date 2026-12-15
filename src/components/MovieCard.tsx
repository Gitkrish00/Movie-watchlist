import type { Movie } from '../types/movie'
import { Link } from 'react-router-dom'

interface MovieCardProps {
  movie: Movie
}

function MovieCard({ movie }: MovieCardProps) {
  return (
    <article className="movie-card">
      <h2>
        <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
      </h2>
      <p>
        {movie.director} · {movie.year}
      </p>
      <p>
        {movie.genre} · Rating: {movie.rating}
      </p>
      <p>
        Status:{' '}
        <span className={`badge badge-${movie.status}`}>{movie.status}</span>
      </p>
      {movie.notes && <p>Note: {movie.notes}</p>}
    </article>
  )
}

export default MovieCard