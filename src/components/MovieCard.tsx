import type { Movie } from '../types/movie'

interface MovieCardProps {
  movie: Movie
}

function MovieCard({ movie }: MovieCardProps) {
  return (
    <article className="movie-card">
      <h2>{movie.title}</h2>
      <p>
        {movie.director} · {movie.year}
      </p>
      <p>
        {movie.genre} · Rating: {movie.rating}
      </p>
      <p>Status: {movie.status}</p>
      {movie.notes && <p>Note: {movie.notes}</p>}
    </article>
  )
}

export default MovieCard