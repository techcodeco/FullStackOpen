import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Button, Card, CardContent, Stack, Typography } from '@mui/material'

const Blog = ({ blog, user, onLike, onDelete }) => {
  const [detailsVisible, setDetailsVisible] = useState(false)
  const isOwner = Boolean(user && blog.user && user.username === blog.user.username)

  return (
    <Card className="blog-card" variant="outlined" data-testid="blog-card">
      <CardContent>
        <Stack spacing={1}>
          <Typography variant="h6" component="div" className="blog-card-title">
            <RouterLink to={`/blogs/${blog.id}`} className="blog-title-link">{blog.title}</RouterLink>
          </Typography>
          <Typography color="text.secondary">{blog.author}</Typography>
          <div>
            <Button size="small" onClick={() => setDetailsVisible((visible) => !visible)}>
              {detailsVisible ? 'hide details' : 'show details'}
            </Button>
          </div>
          {detailsVisible && (
            <Stack spacing={1} className="blog-details">
              <Typography component="p">{blog.url}</Typography>
              <Typography component="p">likes: <span className="blog-likes">{blog.likes}</span></Typography>
              <Typography component="p">added by {blog.user?.name || blog.user?.username || 'unknown user'}</Typography>
              {user && (
                <div>
                  <Button size="small" variant="outlined" onClick={() => onLike(blog)}>like</Button>
                </div>
              )}
              {isOwner && (
                <div>
                  <Button size="small" color="error" variant="outlined" onClick={() => onDelete(blog)}>remove</Button>
                </div>
              )}
            </Stack>
          )}
        </Stack>
      </CardContent>
    </Card>
  )
}

export default Blog
