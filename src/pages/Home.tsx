import { Link } from 'react-router-dom'

function Home() {
  return (
    <section>
      <h1>Movie Watchlist</h1>
      <p>Keep track of the films you want to watch, are watching, and have watched.</p>
      <Link to="/movies">Browse movies</Link>
    </section>
  )
}

export default Home