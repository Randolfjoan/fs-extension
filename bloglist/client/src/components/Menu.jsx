import { Link } from 'react-router'
import { useStore } from '../store'

const Menu = () => {
  const user = useStore((s) => s.user)
  const logout = useStore((s) => s.logout)

  const padding = { paddingRight: 6 }

  return (
    <nav className="menu">
      <Link style={padding} to="/">
        blogs
      </Link>
      <Link style={padding} to="/users">
        users
      </Link>
      {user && (
        <Link style={padding} to="/create">
          new blog
        </Link>
      )}
      {!user && (
        <Link style={padding} to="/login">
          login
        </Link>
      )}
      {user && (
        <span>
          {user.name} logged in <button onClick={logout}>logout</button>
        </span>
      )}
    </nav>
  )
}

export default Menu
