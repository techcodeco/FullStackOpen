const personsRouter = require('express').Router()
const Person = require('../models/person')

// GET /api/persons
personsRouter.get('/', async (_request, response, next) => {
  try {
    const persons = await Person.find({})
    response.json(persons)
  } catch (error) {
    next(error)
  }
})

// GET /api/persons/:id
personsRouter.get('/:id', async (request, response, next) => {
  try {
    const person = await Person.findById(request.params.id)
    if (!person) {
      return response.status(404).json({ error: 'person not found' })
    }
    response.json(person)
  } catch (error) {
    next(error)
  }
})

// POST /api/persons
personsRouter.post('/', async (request, response, next) => {
  try {
    const body = request.body || {}
    const name = typeof body.name === 'string' ? body.name.trim() : ''
    const number = typeof body.number === 'string' ? body.number.trim() : ''

    if (!name || !number) {
      return response.status(400).json({ error: 'name and number are required' })
    }

    const normalizedName = name
    const existingPerson = await Person.findOne({
      name: { $regex: `^${escapeRegExp(normalizedName)}$`, $options: 'i' },
    })

    if (existingPerson) {
      return response.status(400).json({ error: 'name must be unique' })
    }

    const person = new Person({
      name: normalizedName,
      number,
    })

    const savedPerson = await person.save()
    response.status(201).json(savedPerson)
  } catch (error) {
    next(error)
  }
})

// DELETE /api/persons/:id
personsRouter.delete('/:id', async (request, response, next) => {
  try {
    const deletedPerson = await Person.findByIdAndDelete(request.params.id)
    if (!deletedPerson) {
      return response.status(404).json({ error: 'person not found' })
    }
    response.status(204).end()
  } catch (error) {
    next(error)
  }
})

// PUT /api/persons/:id
personsRouter.put('/:id', async (request, response, next) => {
  try {
    const body = request.body || {}
    const name = typeof body.name === 'string' ? body.name.trim() : ''
    const number = typeof body.number === 'string' ? body.number.trim() : ''

    if (!name || !number) {
      return response.status(400).json({ error: 'name and number are required' })
    }

    const existingPerson = await Person.findById(request.params.id)
    if (!existingPerson) {
      return response.status(404).json({ error: 'person not found' })
    }

    const normalizedName = name.trim()
    const duplicate = await Person.findOne({
      _id: { $ne: existingPerson._id },
      name: { $regex: `^${escapeRegExp(normalizedName)}$`, $options: 'i' },
    })

    if (duplicate) {
      return response.status(400).json({ error: 'name must be unique' })
    }

    existingPerson.name = normalizedName
    existingPerson.number = number
    const updatedPerson = await existingPerson.save()
    response.json(updatedPerson)
  } catch (error) {
    next(error)
  }
})

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

module.exports = personsRouter
