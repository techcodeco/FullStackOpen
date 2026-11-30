import { Stack, Typography } from '@mui/material'
import Blog from './Blog.jsx'

const BlogList = ({ blogs, user, onLike, onDelete }) => {
  const sortedBlogs = [...blogs].sort((first, second) => second.likes - first.likes)

  return (
    <Stack spacing={2}>
      <Typography variant="h4" component="h2">blogs</Typography>
      {sortedBlogs.map((blog) => (
        <Blog key={blog.id} blog={blog} user={user} onLike={onLike} onDelete={onDelete} />
      ))}
    </Stack>
  )
}

export default BlogList
