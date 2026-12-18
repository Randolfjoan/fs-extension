import { BrowserRouter as Router, Routes, Route } from 'react-router'
import Menu from './components/Menu'
import Notification from './components/Notification'
import ErrorBoundary from './components/ErrorBoundary'
import BlogList from './components/BlogList'
import Blog from './components/Blog'
import CreateNew from './components/CreateNew'
import Users from './components/Users'
import User from './components/User'
import LoginForm from './components/LoginForm'
import NotFound from './components/NotFound'

const App = () => (
  <Router>
    <div>
      <Menu />
      <Notification />
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<BlogList />} />
          <Route path="/blogs/:id" element={<Blog />} />
          <Route path="/create" element={<CreateNew />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<User />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </div>
  </Router>
)

export default App
