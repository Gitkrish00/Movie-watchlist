import { useNavigate } from 'react-router-dom'
import MovieForm from '../components/MovieForm'
import { useMovies } from '../hooks/useMovies'
import { useMovieStore } from '../store/movieStore'
import type { MovieInput } from '../services/movieService'

function AddMovie() {
  const { loading, error } = useMovies()
  const addMovie = useMovieStore((state) => state.addMovie)
  const navigate = useNavigate()

  async function handleSubmit(input: MovieInput) {
    const created = await addMovie(input)
    navigate(`/movies/${created.id}`)
  }

  if (loading) return <p>Loading...</p>
  if (error) return <p role="alert">Something went wrong: {error}</p>

  return (
    <section>
      <h1>Add a movie</h1>
      <MovieForm submitLabel="Add movie" onSubmit={handleSubmit} />
    </section>
  )
}

export default AddMovie