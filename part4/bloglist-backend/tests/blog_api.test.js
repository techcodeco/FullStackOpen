const { test, describe, before, beforeEach, after } = require('node:test')
const assert = require('node:assert/strict')
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const supertest = require('supertest')
const app = require('../app')
const config = require('../utils/config')
const Blog = require('../models/blog')
const User = require('../models/user')

const api = supertest(app)

let firstUser
let secondUser
let firstToken
let secondToken

const createUser = async ({ username, name, password }) => {
  const passwordHash = await bcrypt.hash(password, 10)
  return User.create({ username, name, passwordHash })
}

const createBlog = async (owner, fields = {}) => {
  const blog = await Blog.create({
    title: fields.title || 'Test blog',
    author: fields.author || 'Test Author',
    url: fields.url || 'https://example.com/test-blog',
    likes: fields.likes === undefined ? 0 : fields.likes,
    user: owner._id,
  })
  owner.blogs = owner.blogs.concat(blog._id)
  await owner.save()
  return blog
}

before(async () => {
  if (!config.MONGODB_URI) {
    throw new Error('TEST_MONGODB_URI is missing. Configure a separate test database in .env.')
  }
  if (!config.SECRET) {
    throw new Error('SECRET is missing from .env.')
  }
  await mongoose.connect(config.MONGODB_URI)
})

beforeEach(async () => {
  await Blog.deleteMany({})
  await User.deleteMany({})

  firstUser = await createUser({
    username: 'testuser',
    name: 'Test User',
    password: 'testpassword',
  })
  secondUser = await createUser({
    username: 'seconduser',
    name: 'Second User',
    password: 'secondpassword',
  })

  firstToken = jwt.sign({ username: firstUser.username, id: firstUser._id }, config.SECRET)
  secondToken = jwt.sign({ username: secondUser.username, id: secondUser._id }, config.SECRET)
})

after(async () => {
  await mongoose.connection.close()
})

describe('Blog API', () => {
  test('blogs are returned as JSON', async () => {
    await createBlog(firstUser)
    await api.get('/api/blogs')
      .expect(200)
      .expect('Content-Type', /application\/json/)
  })

  test('all blogs are returned and contain id instead of _id', async () => {
    await createBlog(firstUser)
    const response = await api.get('/api/blogs').expect(200)
    assert.strictEqual(response.body.length, 1)
    assert.ok(response.body[0].id)
    assert.strictEqual(response.body[0]._id, undefined)
  })

  test('blogs include populated creator information', async () => {
    await createBlog(firstUser)
    const response = await api.get('/api/blogs').expect(200)
    assert.deepStrictEqual(response.body[0].user.username, 'testuser')
    assert.strictEqual(response.body[0].user.passwordHash, undefined)
  })

  test('a blog can be created with a valid token', async () => {
    const newBlog = {
      title: 'Using Supertest',
      author: 'Full Stack Student',
      url: 'https://example.com/supertest',
      likes: 7,
    }

    const response = await api.post('/api/blogs')
      .set('Authorization', `Bearer ${firstToken}`)
      .send(newBlog)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    assert.strictEqual(response.body.title, newBlog.title)
    assert.strictEqual(response.body.likes, 7)
    assert.strictEqual(response.body.user.username, 'testuser')

    const blogsAtEnd = await Blog.find({})
    assert.strictEqual(blogsAtEnd.length, 1)
  })

  test('a blog cannot be created without a token', async () => {
    await api.post('/api/blogs')
      .send({ title: 'No token', url: 'https://example.com/no-token' })
      .expect(401)
  })

  test('likes defaults to zero when omitted', async () => {
    const response = await api.post('/api/blogs')
      .set('Authorization', `Bearer ${firstToken}`)
      .send({ title: 'Default likes', url: 'https://example.com/default-likes' })
      .expect(201)

    assert.strictEqual(response.body.likes, 0)
  })

  test('a blog without title is not created', async () => {
    await api.post('/api/blogs')
      .set('Authorization', `Bearer ${firstToken}`)
      .send({ url: 'https://example.com/no-title' })
      .expect(400)
    assert.strictEqual(await Blog.countDocuments({}), 0)
  })

  test('a blog without url is not created', async () => {
    await api.post('/api/blogs')
      .set('Authorization', `Bearer ${firstToken}`)
      .send({ title: 'No URL' })
      .expect(400)
    assert.strictEqual(await Blog.countDocuments({}), 0)
  })

  test('a blog can be deleted by its creator', async () => {
    const blog = await createBlog(firstUser)
    await api.delete(`/api/blogs/${blog._id}`)
      .set('Authorization', `Bearer ${firstToken}`)
      .expect(204)
    assert.strictEqual(await Blog.countDocuments({}), 0)
    const refreshedUser = await User.findById(firstUser._id)
    assert.strictEqual(refreshedUser.blogs.length, 0)
  })

  test('a blog cannot be deleted by another user', async () => {
    const blog = await createBlog(firstUser)
    await api.delete(`/api/blogs/${blog._id}`)
      .set('Authorization', `Bearer ${secondToken}`)
      .expect(403)
    assert.strictEqual(await Blog.countDocuments({}), 1)
  })

  test('a blog cannot be deleted without a token', async () => {
    const blog = await createBlog(firstUser)
    await api.delete(`/api/blogs/${blog._id}`).expect(401)
  })

  test('deleting a non-existing blog returns 404', async () => {
    const nonExistingId = new mongoose.Types.ObjectId()
    await api.delete(`/api/blogs/${nonExistingId}`)
      .set('Authorization', `Bearer ${firstToken}`)
      .expect(404)
  })

  test('a blog can be updated', async () => {
    const blog = await createBlog(firstUser, { likes: 3 })
    const response = await api.put(`/api/blogs/${blog._id}`)
      .send({ likes: 12 })
      .expect(200)

    assert.strictEqual(response.body.likes, 12)
  })

  test('updating a non-existing blog returns 404', async () => {
    const nonExistingId = new mongoose.Types.ObjectId()
    await api.put(`/api/blogs/${nonExistingId}`)
      .send({ likes: 12 })
      .expect(404)
  })

  test('malformatted blog id returns 400', async () => {
    await api.get('/api/blogs/not-an-object-id').expect(400)
  })
})

describe('User API and authentication', () => {
  test('a valid user can be created and password is not returned', async () => {
    const response = await api.post('/api/users')
      .send({ username: 'newuser', name: 'New User', password: 'secret123' })
      .expect(201)

    assert.strictEqual(response.body.username, 'newuser')
    assert.strictEqual(response.body.passwordHash, undefined)
    const storedUser = await User.findOne({ username: 'newuser' })
    assert.notStrictEqual(storedUser.passwordHash, 'secret123')
  })

  test('user creation fails when username is missing', async () => {
    await api.post('/api/users')
      .send({ name: 'No Username', password: 'secret123' })
      .expect(400)
  })

  test('user creation fails when password is missing', async () => {
    await api.post('/api/users')
      .send({ username: 'nopassword', name: 'No Password' })
      .expect(400)
  })

  test('username shorter than 3 characters is rejected', async () => {
    await api.post('/api/users')
      .send({ username: 'ab', name: 'Short', password: 'secret123' })
      .expect(400)
  })

  test('password shorter than 3 characters is rejected', async () => {
    await api.post('/api/users')
      .send({ username: 'validname', name: 'Valid', password: 'ab' })
      .expect(400)
  })

  test('duplicate username is rejected', async () => {
    await api.post('/api/users')
      .send({ username: 'testuser', name: 'Duplicate', password: 'secret123' })
      .expect(400)
  })

  test('all users are returned with their blogs populated', async () => {
    await createBlog(firstUser, { title: 'User blog' })
    const response = await api.get('/api/users').expect(200)
    const userInResponse = response.body.find((user) => user.username === 'testuser')
    assert.strictEqual(userInResponse.blogs.length, 1)
    assert.strictEqual(userInResponse.blogs[0].title, 'User blog')
    assert.strictEqual(userInResponse.passwordHash, undefined)
  })

  test('login succeeds with correct credentials', async () => {
    const response = await api.post('/api/login')
      .send({ username: 'testuser', password: 'testpassword' })
      .expect(200)
    assert.ok(response.body.token)
    assert.strictEqual(response.body.username, 'testuser')
  })

  test('login fails with incorrect credentials', async () => {
    await api.post('/api/login')
      .send({ username: 'testuser', password: 'wrong-password' })
      .expect(401)
  })

  test('a malformed token is rejected when creating a blog', async () => {
    await api.post('/api/blogs')
      .set('Authorization', 'Bearer not-a-valid-token')
      .send({ title: 'Invalid token', url: 'https://example.com/invalid' })
      .expect(401)
  })
})
