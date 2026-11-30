// Add the following imports near the top of part4/phonebook-backend/app.js:
const Blog = require('./models/blog')
const User = require('./models/user')

// Add this route BEFORE middleware.unknownEndpoint and middleware.errorHandler.
// It is only registered when NODE_ENV=test, so it is unavailable in development/production.
if (process.env.NODE_ENV === 'test') {
  app.post('/api/testing/reset', async (_request, response, next) => {
    try {
      await Blog.deleteMany({})
      await User.deleteMany({})
      response.status(204).end()
    } catch (error) {
      next(error)
    }
  })
}
