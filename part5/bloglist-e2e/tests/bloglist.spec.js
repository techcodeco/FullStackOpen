import { test, expect } from '@playwright/test'

const apiBase = 'http://127.0.0.1:3003/api'
const testUser = { username: 'part5user', name: 'Part Five User', password: 'secret123' }

const loginThroughUI = async (page, username = testUser.username, password = testUser.password) => {
  await page.goto('/login')
  await page.getByLabel('username').fill(username)
  await page.getByLabel('password').fill(password)
  await page.getByRole('button', { name: 'login' }).click()
}

const createBlogThroughUI = async (page, title = 'Playwright blog') => {
  await page.getByRole('link', { name: 'new blog' }).click()
  await page.getByRole('button', { name: 'create new blog' }).click()
  await page.getByLabel('title').fill(title)
  await page.getByLabel('author').fill('Playwright Author')
  await page.getByLabel('url').fill('https://example.test/playwright')
  await page.getByRole('button', { name: 'create', exact: true }).click()
  await expect(page.getByRole('link', { name: title })).toBeVisible()
}

test.beforeEach(async ({ request }) => {
  const reset = await request.post(`${apiBase}/testing/reset`)
  expect(reset.ok()).toBeTruthy()
  const createdUser = await request.post(`${apiBase}/users`, { data: testUser })
  expect(createdUser.status()).toBe(201)
})

test('login form is shown by default', async ({ page }) => {
  // In the final routed version, the login view has its own /login route.
  await page.goto('/login')
  await expect(page.getByRole('heading', { name: 'Log in to application' })).toBeVisible()
  await expect(page.getByLabel('username')).toBeVisible()
})

test('login succeeds with correct credentials', async ({ page }) => {
  await loginThroughUI(page)
  await expect(page.getByText('Part Five User logged in')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'blogs' })).toBeVisible()
})

test('login fails with incorrect credentials', async ({ page }) => {
  await loginThroughUI(page, testUser.username, 'incorrect-password')
  await expect(page.getByRole('alert')).toContainText(/invalid username or password|wrong username or password/i)
  await expect(page.getByLabel('password')).toBeVisible()
})

test('a logged-in user can create a blog', async ({ page }) => {
  await loginThroughUI(page)
  await createBlogThroughUI(page, 'Blog created by Playwright')
})

test('a logged-in user can like a blog', async ({ page }) => {
  await loginThroughUI(page)
  await createBlogThroughUI(page, 'Blog to like')
  await page.getByRole('link', { name: 'Blog to like' }).click()
  await expect(page.getByTestId('blog-likes')).toHaveText('0')
  await page.getByRole('button', { name: 'like' }).click()
  await expect(page.getByTestId('blog-likes')).toHaveText('1')
})

test('the owner can delete a blog', async ({ page }) => {
  await loginThroughUI(page)
  await createBlogThroughUI(page, 'Blog to delete')
  await page.getByRole('link', { name: 'Blog to delete' }).click()
  page.once('dialog', (dialog) => dialog.accept())
  await page.getByRole('button', { name: 'remove' }).click()
  await expect(page.getByRole('link', { name: 'Blog to delete' })).not.toBeVisible()
})

test('only the creator sees the delete button', async ({ page, request }) => {
  await loginThroughUI(page)
  await createBlogThroughUI(page, 'Owner only delete')
  await page.getByRole('button', { name: 'logout' }).click()

  const secondUser = { username: 'otheruser', name: 'Other User', password: 'secret123' }
  const secondUserResponse = await request.post(`${apiBase}/users`, { data: secondUser })
  expect(secondUserResponse.status()).toBe(201)
  await loginThroughUI(page, secondUser.username, secondUser.password)
  await page.getByRole('link', { name: 'Owner only delete' }).click()
  await expect(page.getByRole('button', { name: 'like' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'remove' })).toHaveCount(0)
})

test('blogs are sorted by likes, highest first', async ({ page, request }) => {
  const loginResponse = await request.post(`${apiBase}/login`, {
    data: { username: testUser.username, password: testUser.password },
  })
  const credentials = await loginResponse.json()
  const headers = { Authorization: `Bearer ${credentials.token}` }

  await request.post(`${apiBase}/blogs`, {
    headers,
    data: { title: 'Low likes blog', author: 'Author', url: 'https://example.test/low', likes: 1 },
  })
  await request.post(`${apiBase}/blogs`, {
    headers,
    data: { title: 'High likes blog', author: 'Author', url: 'https://example.test/high', likes: 9 },
  })

  await loginThroughUI(page)
  const titles = page.locator('.blog-card-title')
  await expect(titles.nth(0)).toContainText('High likes blog')
  await expect(titles.nth(1)).toContainText('Low likes blog')
})
