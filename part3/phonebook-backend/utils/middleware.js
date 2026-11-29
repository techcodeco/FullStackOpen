const logger = require('./logger')

const requestLogger = (request, response, next) => {
  logger.info('Method:', request.method)
  logger.info('Path:  ', request.path)
  logger.info('Body:  ', request.body)
  logger.info('---')
  next()
}

const unknownEndpoint = (request, response) => {
  response.status(404).json({ error: 'unknown endpoint' })
}

const errorHandler = (error, _request, response, next) => {
  logger.error(error.message)

  if (error.name === 'CastError' || error.name === 'ValidationError') {
    return response.status(400).json({ error: error.message })
  }

  if (error.code === 11000) {
    return response.status(400).json({ error: 'name must be unique' })
  }

  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ error: 'malformed JSON body' })
  }

  if (response.headersSent) {
    return next(error)
  }

  response.status(500).json({ error: 'internal server error' })
}

module.exports = { requestLogger, unknownEndpoint, errorHandler }
