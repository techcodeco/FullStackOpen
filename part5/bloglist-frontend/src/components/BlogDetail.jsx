import { Button, Paper, Stack, Typography } from '@mui/material'

const BlogDetail = ({ blog, user, onLike, onDelete }) => {
  if (!blog) return null

  const isOwner = Boolean(user && blog.user && user.username === blog.user.username)

  return (
    <Paper component="article" elevation={0} className="surface-card blog-detail">
      <Stack spacing={2}>
        <Typography variant="h4" component="h2">{blog.title}</Typography>
        <Typography color="text.secondary">by {blog.author}</Typography>
        <Typography component="a" href={blog.url} target="_blank" rel="noreferrer">{blog.url}</Typography>
        <Typography>likes: <span data-testid="blog-likes">{blog.likes}</span></Typography>
        <Typography>added by {blog.user?.name || blog.user?.username || 'unknown user'}</Typography>
        {user && <div><Button variant="contained" onClick={() => onLike(blog)}>like</Button></div>}
        {isOwner && <div><Button variant="outlined" color="error" onClick={() => onDelete(blog)}>remove</Button></div>}
      </Stack>
    </Paper>
  )
}

export default BlogDetail
