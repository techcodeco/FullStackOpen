import { expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Blog from './Blog.jsx'

const blog = {
  id: 'blog-1',
  title: 'Testing React components',
  author: 'Ada Lovelace',
  url: 'https://example.test/blog',
  likes: 7,
  user: { id: 'user-1', username: 'ada', name: 'Ada Lovelace' },
}

const renderBlog = (props = {}) => render(
  <MemoryRouter>
    <Blog blog={blog} user={{ username: 'ada' }} onLike={vi.fn()} onDelete={vi.fn()} {...props} />
  </MemoryRouter>,
)

test('renders title and author but hides URL and likes by default', () => {
  renderBlog()
  expect(screen.getByText('Testing React components')).toBeInTheDocument()
  expect(screen.getByText('Ada Lovelace')).toBeInTheDocument()
  expect(screen.queryByText('https://example.test/blog')).not.toBeInTheDocument()
  expect(screen.queryByText(/likes:/)).not.toBeInTheDocument()
})

test('shows URL and likes after clicking the details button', async () => {
  const user = userEvent.setup()
  renderBlog()
  await user.click(screen.getByRole('button', { name: 'show details' }))
  expect(screen.getByText('https://example.test/blog')).toBeInTheDocument()
  expect(screen.getByText('7', { selector: 'span' })).toBeInTheDocument()
})

test('calls the like handler twice when the like button is clicked twice', async () => {
  const user = userEvent.setup()
  const onLike = vi.fn()
  renderBlog({ onLike })
  await user.click(screen.getByRole('button', { name: 'show details' }))
  const likeButton = screen.getByRole('button', { name: 'like' })
  await user.click(likeButton)
  await user.click(likeButton)
  expect(onLike).toHaveBeenCalledTimes(2)
})
