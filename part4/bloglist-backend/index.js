const mongoose = require('mongoose')
const app = require('./app')
const config = require('./utils/config')
const logger = require('./utils/logger')

const start = async () => {
  if (!config.MONGODB_URI) {
    throw new Error('MONGODB_URI is not configured')
  }
  if (!config.SECRET) {
    throw new Error('SECRET is not configured')
  }

  await mongoose.connect(config.MONGODB_URI)
  logger.info('Connected to MongoDB')

  const port = config.PORT
  app.listen(port, '0.0.0.0', () => {
    logger.info(`Server running on port ${port}`)
  })
}

start().catch((error) => {
  logger.error('Failed to start application:', error.message)
  process.exit(1)
})
