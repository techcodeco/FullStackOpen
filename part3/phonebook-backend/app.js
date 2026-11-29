const express = require('express')
const cors = require('cors')
const path = require('path')
const morgan = require('morgan')
const personsRouter = require('./controllers/persons')
const { requestLogger } = require('./utils/middleware')
const { unknownEndpoint, errorHandler } = require('./utils/middleware')
const config = require('./utils/config')

const app = express()

// Parse JSON before logging so the request body is available to Morgan.
app.use(express.json())

// In development the Vite frontend runs on a separate origin.
if (config.NODE_ENV !== 'production') {
  app.use(cors({ origin: config.CLIENT_ORIGIN }))
}

// Exercise 3.7: Morgan tiny logging.
// Exercise 3.8: include the parsed POST body in the log output.
morgan.token('body', (request) => JSON.stringify(request.body || {}))
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

// Retain a small custom request logger for inspecting requests while developing.
app.use(requestLogger)

app.get('/api/health', (_request, response) => {
  response.status(200).json({ status: 'ok' })
})

app.get('/info', async (_request, response, next) => {
  try {
    const Person = require('./models/person')
    const count = await Person.countDocuments({})
    const requestTime = new Date().toString()
    response.type('html').send(`
      <!doctype html>
      <html lang="en">
        <head><meta charset="utf-8"><title>Phonebook info</title></head>
        <body>
          <p>Phonebook has info for ${count} people</p>
          <p>${requestTime}</p>
        </body>
      </html>
    `)
  } catch (error) {
    next(error)
  }
})

app.use('/api/persons', personsRouter)

// In production, Express serves the Vite build from client/dist.
const clientDist = path.join(__dirname, 'client', 'dist')
app.use(express.static(clientDist))

// Unknown API endpoints return JSON; other unknown paths return a plain 404.
app.use((request, response, next) => {
  if (request.path.startsWith('/api/')) {
    return unknownEndpoint(request, response)
  }

  if (request.method === 'GET') {
    return response.sendFile(path.join(clientDist, 'index.html'), (error) => {
      if (error) next()
    })
  }

  next()
})

app.use((request, response) => {
  response.status(404).json({ error: 'not found' })
})

app.use(errorHandler)

module.exports = app
