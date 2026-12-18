import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import User from './models/User.js'
import Blog from './models/Blog.js'

const app = express()
app.use(cors())
app.use(express.json())

const SECRET = process.env.SECRET || 'dev-secret'

const tokenFrom = (req) => {
  const auth = req.get('authorization')
  if (auth && auth.startsWith('Bearer ')) return auth.slice(7)
  return null
}

const userFrom = async (req) => {
  const token = tokenFrom(req)
  if (!token) return null
  try {
    const decoded = jwt.verify(token, SECRET)
    return await User.findById(decoded.id)
  } catch {
    return null
  }
}

const populateBlog = (id) =>
  Blog.findById(id).populate('user', { username: 1, name: 1 })

if (process.env.NODE_ENV === 'test') {
  app.post('/api/testing/reset', async (req, res) => {
    await Blog.deleteMany({})
    await User.deleteMany({})
    res.status(204).end()
  })
}

app.post('/api/users', async (req, res) => {
  const { username, name, password } = req.body
  if (!username || !password) {
    return res.status(400).json({ error: 'username and password required' })
  }
  const existing = await User.findOne({ username })
  if (existing) {
    return res.status(400).json({ error: 'username must be unique' })
  }
  const passwordHash = await bcrypt.hash(password, 10)
  const user = new User({ username, name, passwordHash })
  const saved = await user.save()
  res.status(201).json(saved)
})

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body
  const user = await User.findOne({ username })
  if (!user) {
    return res.status(401).json({ error: 'invalid username or password' })
  }
  const ok = await bcrypt.compare(password || '', user.passwordHash)
  if (!ok) {
    return res.status(401).json({ error: 'invalid username or password' })
  }
  const token = jwt.sign({ username: user.username, id: user._id.toString() }, SECRET)
  res.json({ token, username: user.username, name: user.name, id: user._id.toString() })
})

app.get('/api/blogs', async (req, res) => {
  const blogs = await Blog.find({}).populate('user', { username: 1, name: 1 })
  res.json(blogs)
})

app.post('/api/blogs', async (req, res) => {
  const user = await userFrom(req)
  if (!user) return res.status(401).json({ error: 'token missing or invalid' })
  const { title, author, url, likes, comments } = req.body
  if (!title || !url) return res.status(400).json({ error: 'title and url required' })
  const blog = new Blog({
    title,
    author,
    url,
    likes: likes || 0,
    comments: comments || [],
    user: user._id,
  })
  const saved = await blog.save()
  user.blogs = user.blogs.concat(saved._id)
  await user.save()
  const populated = await populateBlog(saved._id)
  res.status(201).json(populated)
})

app.put('/api/blogs/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'invalid id' })
  }
  const blog = await Blog.findById(req.params.id)
  if (!blog) return res.status(404).json({ error: 'blog not found' })
  if (typeof req.body.likes === 'number') blog.likes = req.body.likes
  else blog.likes = (blog.likes || 0) + 1
  await blog.save()
  const populated = await populateBlog(blog._id)
  res.json(populated)
})

app.delete('/api/blogs/:id', async (req, res) => {
  const user = await userFrom(req)
  if (!user) return res.status(401).json({ error: 'token missing or invalid' })
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'invalid id' })
  }
  const blog = await Blog.findById(req.params.id)
  if (!blog) return res.status(404).json({ error: 'blog not found' })
  if (!blog.user || blog.user.toString() !== user._id.toString()) {
    return res.status(403).json({ error: 'only the creator can delete a blog' })
  }
  await blog.deleteOne()
  user.blogs = user.blogs.filter((id) => id.toString() !== blog._id.toString())
  await user.save()
  res.status(204).end()
})

app.post('/api/blogs/:id/comments', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'invalid id' })
  }
  const blog = await Blog.findById(req.params.id)
  if (!blog) return res.status(404).json({ error: 'blog not found' })
  const content = (req.body.content || '').toString().trim()
  if (!content) return res.status(400).json({ error: 'comment content required' })
  blog.comments = blog.comments.concat({ content })
  await blog.save()
  const populated = await populateBlog(blog._id)
  res.status(201).json(populated)
})

app.get('/api/users', async (req, res) => {
  const users = await User.find({}).populate('blogs', {
    title: 1,
    author: 1,
    url: 1,
    likes: 1,
  })
  res.json(users)
})

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const clientDist = path.join(__dirname, '..', 'client', 'dist')
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist))
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
      res.sendFile(path.join(clientDist, 'index.html'))
    } else {
      next()
    }
  })
}

export default app
