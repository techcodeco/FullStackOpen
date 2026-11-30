import { Alert, Snackbar } from '@mui/material'

const Notification = ({ notification, onClose }) => {
  if (!notification) return null

  return (
    <Snackbar
      open={Boolean(notification)}
      autoHideDuration={5000}
      onClose={onClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
    >
      <Alert
        onClose={onClose}
        severity={notification.type || 'success'}
        variant="filled"
        role="alert"
        sx={{ width: '100%', minWidth: { sm: 340 } }}
      >
        {notification.message}
      </Alert>
    </Snackbar>
  )
}

export default Notification
