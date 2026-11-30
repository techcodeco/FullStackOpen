import { expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from './BlogForm.jsx'

test('calls createBlog with the correct details', async () => {
  const user = userEvent.setup()
  const createBlog = vi.fn().mockResolvedValue({ id: 'new-blog' })
  render(<BlogForm createBlog={createBlog} />)

  await user.type(screen.getByLabelText(/^title/i), 'A new test blog')
  await user.type(screen.getByLabelText(/^author/i), 'Grace Hopper')
  await user.type(screen.getByLabelText(/^url/i), 'https://example.test/new-blog')
  await user.click(screen.getByRole('button', { name: 'create' }))

  expect(createBlog).toHaveBeenCalledWith({
    title: 'A new test blog',
    author: 'Grace Hopper',
    url: 'https://example.test/new-blog',
  })
})
