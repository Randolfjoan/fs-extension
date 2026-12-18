import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useStore } from '../store'

const CreateNew = () => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const createBlog = useStore((s) => s.createBlog)
  const notify = useStore((s) => s.notify)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await createBlog({ title, author, url })
      navigate('/')
    } catch (err) {
      notify(err.message, 'error')
    }
  }

  return (
    <div>
      <h2>Create new blog</h2>
      <form onSubmit={handleSubmit}>
        <div>
          title
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          author
          <input value={author} onChange={(e) => setAuthor(e.target.value)} />
        </div>
        <div>
          url
          <input value={url} onChange={(e) => setUrl(e.target.value)} />
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default CreateNew
