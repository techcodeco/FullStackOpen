import { expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import RegisterForm from './RegisterForm.jsx'

test('submits name, username, and password when the confirmation matches', async () => {
  const user = userEvent.setup()
  const onRegister = vi.fn().mockResolvedValue(true)
  render(<RegisterForm onRegister={onRegister} />)

  await user.type(screen.getByLabelText(/^name/i), 'Ada Lovelace')
  await user.type(screen.getByLabelText(/^username/i), 'ada')
  await user.type(screen.getByLabelText(/^password/i), 'secret123')
  await user.type(screen.getByLabelText(/^confirm password/i), 'secret123')
  await user.click(screen.getByRole('button', { name: 'create account' }))

  expect(onRegister).toHaveBeenCalledWith({
    name: 'Ada Lovelace',
    username: 'ada',
    password: 'secret123',
  })
})

test('does not submit when passwords do not match', async () => {
  const user = userEvent.setup()
  const onRegister = vi.fn()
  render(<RegisterForm onRegister={onRegister} />)

  await user.type(screen.getByLabelText(/^name/i), 'Ada Lovelace')
  await user.type(screen.getByLabelText(/^username/i), 'ada')
  await user.type(screen.getByLabelText(/^password/i), 'secret123')
  await user.type(screen.getByLabelText(/^confirm password/i), 'different123')
  await user.click(screen.getByRole('button', { name: 'create account' }))

  expect(onRegister).not.toHaveBeenCalled()
  expect(screen.getByRole('alert')).toHaveTextContent('Passwords do not match')
})
