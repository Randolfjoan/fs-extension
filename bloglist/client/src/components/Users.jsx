import { useEffect } from 'react'
import { Link } from 'react-router'
import { useStore } from '../store'

const Users = () => {
  const users = useStore((s) => s.users)
  const fetchUsers = useStore((s) => s.fetchUsers)

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  return (
    <div>
      <h2>Users</h2>
      <table>
        <thead>
          <tr>
            <th>name</th>
            <th>blogs created</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>
                <Link to={`/users/${user.id}`}>{user.name}</Link>
              </td>
              <td>{(user.blogs || []).length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Users
