import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { useStore } from '../store'
import NotFound from './NotFound'

const Blog = () => {
  const { id } = useParams()
  const blogs = useStore((s) => s.blogs)
  const blogsLoaded = useStore((s) => s.blogsLoaded)
  const fetchBlogs = useStore((s) => s.fetchBlogs)
  const likeBlog = useStore((s) => s.likeBlog)
  const deleteBlog = useStore((s) => s.deleteBlog)
  const addComment = useStore((s) => s.addComment)
  const user = useStore((s) => s.user)
  const [comment, setComment] = useState('')

  useEffect(() => {
    if (!blogsLoaded) fetchBlogs()
  }, [blogsLoaded, fetchBlogs])

  const blog = blogs.find((b) => b.id === id)

  if (!blog) {
    return <NotFound />
  }

  const handleLike = () => likeBlog(blog)

  const handleDelete = async () => {
    await deleteBlog(blog.id)
  }

  const handleComment = async (e) => {
    e.preventDefault()
    if (!comment.trim()) return
    await addComment(blog.id, comment)
    setComment('')
  }

  return (
    <div>
      <h2>{blog.title}</h2>
      <p>{blog.author}</p>
      <a href={blog.url}>{blog.url}</a>
      <div>
        {blog.likes} likes
        <button onClick={handleLike}>like</button>
      </div>
      <p>Added by {blog.user.name}</p>
      {user && blog.user.username === user.username && (
        <button onClick={handleDelete}>delete</button>
      )}
      <h3>Comments</h3>
      <ul>
        {(blog.comments || []).map((c, i) => (
          <li key={c.id || i}>{c.content}</li>
        ))}
      </ul>
      <form onSubmit={handleComment}>
        <input
          aria-label="comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button type="submit">add comment</button>
      </form>
    </div>
  )
}

export default Blog
