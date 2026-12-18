import { create } from 'zustand'
import blogService from './services/blogs'
import userService from './services/users'
import { getUser, saveUser, removeUser } from './services/persistentUser'

let notificationTimer = null

export const useStore = create((set, get) => ({
  user: getUser(),
  notification: null,
  blogs: [],
  blogsLoaded: false,
  users: [],

  notify: (message, type = 'info') => {
    set({ notification: { message, type } })
    if (notificationTimer) clearTimeout(notificationTimer)
    notificationTimer = setTimeout(() => set({ notification: null }), 5000)
  },

  login: async (username, password) => {
    const user = await userService.login(username, password)
    saveUser(user)
    set({ user })
    return user
  },

  logout: () => {
    removeUser()
    set({ user: null })
  },

  fetchBlogs: async () => {
    const blogs = await blogService.getAll()
    set({ blogs, blogsLoaded: true })
    return blogs
  },

  createBlog: async (blogObject) => {
    const { user } = get()
    const created = await blogService.create(blogObject, user.token)
    set((state) => ({ blogs: [...state.blogs, created] }))
    get().notify(`a new blog '${created.title}' added`, 'success')
    return created
  },

  likeBlog: async (blog) => {
    const updated = await blogService.update(blog.id, { ...blog, likes: blog.likes + 1 })
    set((state) => ({
      blogs: state.blogs.map((b) => (b.id === updated.id ? updated : b)),
    }))
    return updated
  },

  deleteBlog: async (id) => {
    const { user } = get()
    await blogService.remove(id, user.token)
    set((state) => ({ blogs: state.blogs.filter((b) => b.id !== id) }))
  },

  addComment: async (id, content) => {
    const updated = await blogService.addComment(id, content)
    set((state) => ({
      blogs: state.blogs.map((b) => (b.id === updated.id ? updated : b)),
    }))
    return updated
  },

  fetchUsers: async () => {
    const users = await userService.getAll()
    set({ users })
    return users
  },
}))
