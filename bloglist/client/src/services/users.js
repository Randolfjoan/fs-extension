const baseUrl = '/api'

export const login = async (username, password) => {
  const response = await fetch(`${baseUrl}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  })
  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err.error || 'login failed')
  }
  return response.json()
}

export const getAll = async () => {
  const response = await fetch(`${baseUrl}/users`)
  if (!response.ok) throw new Error('Failed to fetch users')
  return response.json()
}

export default { login, getAll }
