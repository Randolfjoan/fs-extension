import { useEffect } from 'react'
import { Link } from 'react-router'
import { useStore } from '../store'

const BlogList = () => {
  const blogs = useStore((s) => s.blogs)
  const fetchBlogs = useStore((s) => s.fetchBlogs)

  useEffect(() => {
    fetchBlogs()
  }, [fetchBlogs])

  return (
    <div>
      <h2>Blogs</h2>
      <ul>
        {blogs.map((blog) => (
          <li key={blog.id}>
            <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default BlogList
