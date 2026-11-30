import { useImperativeHandle, useState } from 'react'
import { Button, Stack } from '@mui/material'

// React 19 receives ref as a regular prop; no forwardRef wrapper is needed.
const Togglable = ({ buttonLabel, children, ref }) => {
  const [visible, setVisible] = useState(false)

  const toggleVisibility = () => setVisible((current) => !current)
  const hide = () => setVisible(false)
  const show = () => setVisible(true)

  useImperativeHandle(ref, () => ({ toggleVisibility, hide, show }), [])

  return (
    <Stack spacing={2}>
      {!visible && (
        <div>
          <Button variant="contained" onClick={show}>{buttonLabel}</Button>
        </div>
      )}
      {visible && (
        <>
          {children}
          <div>
            <Button variant="outlined" color="secondary" onClick={hide}>cancel</Button>
          </div>
        </>
      )}
    </Stack>
  )
}

export default Togglable
