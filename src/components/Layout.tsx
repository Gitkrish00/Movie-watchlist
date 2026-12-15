import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

function Layout() {
  const token = useAuthStore((state) => state.token)
  const username = useAuthStore((state) => state.username)
  const logout = useAuthStore((state) => state.logout)
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <>
      <header>
        <nav aria-label="Main navigation">
          <ul className="nav-list">
            <li>
              <NavLink to="/" end>Home</NavLink>
            </li>
            <li>
              <NavLink to="/movies" end>Movies</NavLink>
            </li>
            {token && (
              <li>
                <NavLink to="/movies/new">Add movie</NavLink>
              </li>
            )}
            <li className="nav-spacer">
              {token ? (
                <button type="button" className="nav-button" onClick={handleLogout}>
                  Log out ({username})
                </button>
              ) : (
                <NavLink to="/login">Log in</NavLink>
              )}
            </li>
          </ul>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <p>Movie Watchlist · Demo app: changes are kept in memory and reset when you refresh.</p>
      </footer>
    </>
  )
}

export default Layout