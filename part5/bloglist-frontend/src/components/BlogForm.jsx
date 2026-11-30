import { useState } from 'react'
import { Button, Paper, Stack, TextField, Typography } from '@mui/material'

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    try {
      await createBlog({ title: title.trim(), author: author.trim(), url: url.trim() })
      setTitle('')
      setAuthor('')
      setUrl('')
    } catch {
      // The parent component displays the error notification.
    } finally {
      setSaving(false)
    }
  }

  return (
    <Paper component="section" elevation={0} className="surface-card">
      <Typography variant="h5" component="h2" gutterBottom>Create new blog</Typography>
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField label="title" name="title" value={title} onChange={({ target }) => setTitle(target.value)} required fullWidth />
          <TextField label="author" name="author" value={author} onChange={({ target }) => setAuthor(target.value)} required fullWidth />
          <TextField label="url" name="url" type="url" value={url} onChange={({ target }) => setUrl(target.value)} required fullWidth />
          <Button type="submit" variant="contained" disabled={saving}>create</Button>
        </Stack>
      </form>
    </Paper>
  )
}

export default BlogForm
