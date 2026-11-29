const PORT = process.env.PORT || 3001
const MONGODB_URI = process.env.MONGODB_URI
const NODE_ENV = process.env.NODE_ENV || 'development'
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173'

module.exports = { PORT, MONGODB_URI, NODE_ENV, CLIENT_ORIGIN }
