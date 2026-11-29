require('dotenv').config()
const mongoose = require('mongoose')
const Person = require('./models/person')

const initialPersons = [
  { name: 'Arto Hellas', number: '040-123456' },
  { name: 'Ada Lovelace', number: '39-445323523' },
  { name: 'Dan Abramov', number: '12-43234345' },
  { name: 'Mary Poppendieck', number: '39-236423122' },
]

const seed = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is missing. Configure it in .env first.')
  }

  await mongoose.connect(process.env.MONGODB_URI)
  try {
    const existingCount = await Person.countDocuments({})
    if (existingCount > 0) {
      console.log(`Seed skipped: database already contains ${existingCount} people.`)
      return
    }

    const inserted = await Person.insertMany(initialPersons)
    console.log(`Inserted ${inserted.length} initial phonebook entries.`)
  } finally {
    await mongoose.connection.close()
  }
}

seed().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
