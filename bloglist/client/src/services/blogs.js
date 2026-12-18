const baseUrl = '/api/blogs'

const getAll = async () => {
  const response = await fetch(baseUrl)
  if (!response.ok) throw new Error('Failed to fetch blogs')
  return response.json()
}

const create = async (blog, token) => {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(blog),
  })
  if (!response.ok) throw new Error('Failed to create blog')
  return response.json()
}

const update = async (id, blog) => {
  const response = await fetch(`${baseUrl}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(blog),
  })
  if (!response.ok) throw new Error('Failed to update blog')
  return response.json()
}

const remove = async (id, token) => {
  const response = await fetch(`${baseUrl}/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!response.ok) throw new Error('Failed to delete blog')
}

const addComment = async (id, content) => {
  const response = await fetch(`${baseUrl}/${id}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content }),
  })
  if (!response.ok) throw new Error('Failed to add comment')
  return response.json()
}

export default { getAll, create, update, remove, addComment }
