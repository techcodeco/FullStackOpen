import { Button, Paper, Stack, TextField, Typography } from '@mui/material'

const LoginForm = ({ username, password, onUsernameChange, onPasswordChange, onSubmit }) => (
  <Paper component="section" elevation={0} className="surface-card login-card">
    <Typography variant="h5" component="h2" gutterBottom>Log in to application</Typography>
    <form onSubmit={onSubmit}>
      <Stack spacing={2}>
        <TextField
          label="username"
          name="username"
          autoComplete="username"
          value={username}
          onChange={onUsernameChange}
          required
          fullWidth
        />
        <TextField
          label="password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={onPasswordChange}
          required
          fullWidth
        />
        <Button type="submit" variant="contained" size="large">login</Button>
      </Stack>
    </form>
  </Paper>
)

export default LoginForm
