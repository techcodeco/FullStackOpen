import { useEffect, useRef, useState } from 'react'
import { Link as RouterLink, Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  AppBar,
  Box,
  Button,
  Container,
  Paper,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material'
import blogsService from './services/blogs.js'
import loginService from './services/login.js'
import usersService from './services/users.js'
import Notification from './components/Notification.jsx'
import LoginForm from './components/LoginForm.jsx'
import RegisterForm from './components/RegisterForm.jsx'
import BlogForm from './components/BlogForm.jsx'
import BlogList from './components/BlogList.jsx'
import BlogDetail from './components/BlogDetail.jsx'
import Togglable from './components/Togglable.jsx'

const STORAGE_KEY = 'loggedBloglistUser'

const readStoredUser = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : null
  } catch {
    window.localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

const LoginView = ({ user, onLogin }) => {
  const location = useLocation()
  const [username, setUsername] = useState(location.state?.username || '')
  const [password, setPassword] = useState('')

  if (user) return <Navigate to="/" replace />

  const submit = async (event) => {
    event.preventDefault()
    await onLogin({ username, password })
    setPassword('')
  }

  return (
    <Stack spacing={2}>
      <LoginForm
        username={username}
        password={password}
        onUsernameChange={({ target }) => setUsername(target.value)}
        onPasswordChange={({ target }) => setPassword(target.value)}
        onSubmit={submit}
      />
    </Stack>
  )
}

const RegisterView = ({ user, onRegister }) => {
  if (user) return <Navigate to="/" replace />

  return <RegisterForm onRegister={onRegister} />
}

const HomeView = ({ blogs, user, onLike, onDelete }) => (
  <Stack spacing={3}>
    <BlogList blogs={blogs} user={user} onLike={onLike} onDelete={onDelete} />
  </Stack>
)

const CreateBlogView = ({ onCreateBlog }) => {
  const formRef = useRef(null)

  const createAndHide = async (blog) => {
    await onCreateBlog(blog)
    formRef.current?.hide()
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h4" component="h2">Create a new blog</Typography>
      <Togglable buttonLabel="create new blog" ref={formRef}>
        <BlogForm createBlog={createAndHide} />
      </Togglable>
    </Stack>
  )
}

const BlogRoute = ({ blogs, user, onLike, onDelete }) => {
  const { id } = useParams()
  const blog = blogs.find((item) => item.id === id)

  if (!blog) {
    return <Typography role="status">Blog not found or still loading</Typography>
  }

  return <BlogDetail blog={blog} user={user} onLike={onLike} onDelete={onDelete} />
}

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(readStoredUser)
  const [notification, setNotification] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (user?.token) blogsService.setToken(user.token)
  }, [user])

  useEffect(() => {
    let active = true
    blogsService.getAll()
      .then((initialBlogs) => {
        if (active) setBlogs(initialBlogs)
      })
      .catch(() => {
        if (active) setNotification({ message: 'Could not load blogs from the server', type: 'error' })
      })
    return () => { active = false }
  }, [])

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type })
  }

  const handleLogin = async (credentials) => {
    try {
      const loggedInUser = await loginService.login(credentials)
      blogsService.setToken(loggedInUser.token)
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedInUser))
      setUser(loggedInUser)
      showNotification(`Welcome ${loggedInUser.name || loggedInUser.username}`)
      navigate('/')
      return loggedInUser
    } catch (error) {
      showNotification(error.response?.data?.error || 'Wrong username or password', 'error')
      return null
    }
  }

  const handleRegister = async (userDetails) => {
    try {
      await usersService.create(userDetails)
      showNotification('Account created successfully. You can now log in.')
      navigate('/login', { state: { username: userDetails.username } })
      return true
    } catch (error) {
      showNotification(error.response?.data?.error || 'Could not create account', 'error')
      return false
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem(STORAGE_KEY)
    blogsService.setToken(null)
    setUser(null)
    showNotification('You have logged out')
    navigate('/')
  }

  const createBlog = async (blogObject) => {
    try {
      const createdBlog = await blogsService.create(blogObject)
      setBlogs((currentBlogs) => currentBlogs.concat(createdBlog))
      showNotification(`A new blog '${createdBlog.title}' was added`)
      navigate('/')
      return createdBlog
    } catch (error) {
      showNotification(error.response?.data?.error || 'Could not create blog', 'error')
      throw error
    }
  }

  const likeBlog = async (blog) => {
    const ownerId = blog.user?.id || blog.user?._id
    const updatedBlog = {
      title: blog.title,
      author: blog.author,
      url: blog.url,
      likes: blog.likes + 1,
      ...(ownerId ? { user: ownerId } : {}),
    }

    try {
      const returnedBlog = await blogsService.update(blog.id, updatedBlog)
      setBlogs((currentBlogs) => currentBlogs.map((item) => item.id === returnedBlog.id ? returnedBlog : item))
      showNotification(`You liked '${blog.title}'`)
    } catch (error) {
      showNotification(error.response?.data?.error || 'Could not like blog', 'error')
    }
  }

  const deleteBlog = async (blog) => {
    const confirmed = window.confirm(`Remove blog '${blog.title}' by ${blog.author}?`)
    if (!confirmed) return

    try {
      await blogsService.remove(blog.id)
      setBlogs((currentBlogs) => currentBlogs.filter((item) => item.id !== blog.id))
      showNotification(`Blog '${blog.title}' was removed`)
      navigate('/')
    } catch (error) {
      showNotification(error.response?.data?.error || 'Could not remove blog', 'error')
    }
  }

  return (
    <Box className="app-shell">
      <AppBar position="static" elevation={0} className="app-bar">
        <Toolbar className="app-toolbar">
          <Typography variant="h6" component={RouterLink} to="/" className="brand-link">Blog List</Typography>
          <Box className="nav-links">
            <Button color="inherit" component={RouterLink} to="/">all blogs</Button>
            {user && <Button color="inherit" component={RouterLink} to="/create">new blog</Button>}
            {!user && <Button color="inherit" component={RouterLink} to="/login">login</Button>}
            {!user && <Button color="inherit" component={RouterLink} to="/register">register</Button>}
          </Box>
          {user && (
            <Stack direction="row" spacing={1} alignItems="center" className="user-actions">
              <Typography variant="body2" className="logged-user">{user.name || user.username} logged in</Typography>
              <Button color="inherit" variant="outlined" size="small" onClick={handleLogout}>logout</Button>
            </Stack>
          )}
        </Toolbar>
      </AppBar>

      <Notification notification={notification} onClose={() => setNotification(null)} />

      <Container maxWidth="md" className="page-container">
        <Paper elevation={0} className="page-panel">
          <Routes>
            <Route path="/" element={<HomeView blogs={blogs} user={user} onLike={likeBlog} onDelete={deleteBlog} />} />
            <Route path="/login" element={<LoginView user={user} onLogin={handleLogin} />} />
            <Route path="/register" element={<RegisterView user={user} onRegister={handleRegister} />} />
            <Route path="/create" element={user ? <CreateBlogView onCreateBlog={createBlog} /> : <Navigate to="/login" replace />} />
            <Route path="/blogs/:id" element={<BlogRoute blogs={blogs} user={user} onLike={likeBlog} onDelete={deleteBlog} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Paper>
        <Typography component="footer" className="footer">Full Stack Open · Blog List</Typography>
      </Container>
    </Box>
  )
}

export default App
