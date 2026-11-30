import { expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import BlogDetail from './BlogDetail.jsx'

const blog = {
  id: 'blog-1',
  title: 'Secure APIs',
  author: 'Linus Torvalds',
  url: 'https://example.test/secure-apis',
  likes: 4,
  user: { id: 'owner-id', username: 'owner', name: 'Blog Owner' },
}

test('unauthenticated users see blog information and likes but no action buttons', () => {
  render(<BlogDetail blog={blog} user={null} onLike={vi.fn()} onDelete={vi.fn()} />)
  expect(screen.getByText('Secure APIs')).toBeInTheDocument()
  expect(screen.getByTestId('blog-likes')).toHaveTextContent('4')
  expect(screen.queryByRole('button', { name: 'like' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'remove' })).not.toBeInTheDocument()
})

test('a logged-in non-owner sees only the like button', () => {
  render(<BlogDetail blog={blog} user={{ username: 'another-user' }} onLike={vi.fn()} onDelete={vi.fn()} />)
  expect(screen.getByRole('button', { name: 'like' })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'remove' })).not.toBeInTheDocument()
})

test('the owner sees both like and remove buttons', () => {
  render(<BlogDetail blog={blog} user={{ username: 'owner' }} onLike={vi.fn()} onDelete={vi.fn()} />)
  expect(screen.getByRole('button', { name: 'like' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'remove' })).toBeInTheDocument()
})
