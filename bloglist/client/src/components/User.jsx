import { useEffect } from 'react'
import { useParams } from 'react-router'
import { useStore } from '../store'

const User = () => {
  const { id } = useParams()
  const users = useStore((s) => s.users)
  const fetchUsers = useStore((s) => s.fetchUsers)

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const user = users.find((u) => u.id === id)

  if (!user) {
    return <p>loading...</p>
  }

  return (
    <div>
      <h2>{user.name}</h2>
      <h3>added blogs</h3>
      <ul>
        {(user.blogs || []).map((blog) => (
          <li key={blog.id}>{blog.title}</li>
        ))}
      </ul>
    </div>
  )
}

export default User
