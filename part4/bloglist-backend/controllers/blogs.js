const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const User = require('../models/user')
const { userExtractor } = require('../utils/middleware')

blogsRouter.get('/', async (request, response) => {
  const blogs = await Blog.find({}).populate('user', { username: 1, name: 1 })
  response.json(blogs)
})

blogsRouter.post('/', userExtractor, async (request, response) => {
  const { title, author, url, likes } = request.body

  const blog = new Blog({
    title,
    author,
    url,
    likes: likes === undefined ? 0 : likes,
    user: request.user._id,
  })

  const savedBlog = await blog.save()
  request.user.blogs = request.user.blogs.concat(savedBlog._id)
  await request.user.save()

  const populatedBlog = await Blog.findById(savedBlog._id)
    .populate('user', { username: 1, name: 1 })

  response.status(201).json(populatedBlog)
})

blogsRouter.delete('/:id', userExtractor, async (request, response) => {
  const blog = await Blog.findById(request.params.id)

  if (!blog) {
    return response.status(404).json({ error: 'blog not found' })
  }

  if (!blog.user || blog.user.toString() !== request.user._id.toString()) {
    return response.status(403).json({ error: 'only the creator can delete this blog' })
  }

  await Blog.findByIdAndDelete(blog._id)
  await User.findByIdAndUpdate(request.user._id, { $pull: { blogs: blog._id } })
  return response.status(204).end()
})

blogsRouter.put('/:id', async (request, response) => {
  const allowedFields = ['title', 'author', 'url', 'likes']
  const updates = Object.fromEntries(
    Object.entries(request.body).filter(([key]) => allowedFields.includes(key)),
  )

  const updatedBlog = await Blog.findByIdAndUpdate(
    request.params.id,
    updates,
    { new: true, runValidators: true, context: 'query' },
  ).populate('user', { username: 1, name: 1 })

  if (!updatedBlog) {
    return response.status(404).json({ error: 'blog not found' })
  }

  return response.json(updatedBlog)
})

module.exports = blogsRouter
