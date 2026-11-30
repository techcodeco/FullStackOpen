import { useState } from 'react'
import { Button, Paper, Stack, TextField, Typography } from '@mui/material'

const RegisterForm = ({ onRegister }) => {
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [validationError, setValidationError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setValidationError('')

    if (username.trim().length < 3) {
      setValidationError('Username must be at least 3 characters long')
      return
    }

    if (password.length < 3) {
      setValidationError('Password must be at least 3 characters long')
      return
    }

    if (password !== confirmPassword) {
      setValidationError('Passwords do not match')
      return
    }

    setSubmitting(true)
    try {
      const created = await onRegister({
        name: name.trim(),
        username: username.trim(),
        password,
      })

      if (created) {
        setName('')
        setUsername('')
        setPassword('')
        setConfirmPassword('')
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Paper component="section" elevation={0} className="surface-card login-card">
      <Typography variant="h5" component="h2" gutterBottom>Create an account</Typography>
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          {validationError && (
            <Typography role="alert" color="error" variant="body2">
              {validationError}
            </Typography>
          )}
          <TextField
            label="name"
            name="name"
            autoComplete="name"
            value={name}
            onChange={({ target }) => setName(target.value)}
            required
            fullWidth
          />
          <TextField
            label="username"
            name="username"
            autoComplete="username"
            value={username}
            onChange={({ target }) => setUsername(target.value)}
            inputProps={{ minLength: 3 }}
            required
            fullWidth
          />
          <TextField
            label="password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            inputProps={{ minLength: 3 }}
            required
            fullWidth
          />
          <TextField
            label="confirm password"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={({ target }) => setConfirmPassword(target.value)}
            required
            fullWidth
          />
          <Button type="submit" variant="contained" size="large" disabled={submitting}>
            {submitting ? 'creating account…' : 'create account'}
          </Button>
        </Stack>
      </form>
    </Paper>
  )
}

export default RegisterForm
