require('dotenv').config()
const mongoose = require('mongoose')
const Person = require('./models/person')

/*
 * Exercise 3.12 command-line helper.
 * Preferred secure setup: put MONGODB_URI in .env (ignored by Git).
 * Then run:
 *   node mongo.js                         -> list entries
 *   node mongo.js "Anna" "040-123456"    -> add an entry
 *
 * The original course syntax (password as argv[2]) is also supported when
 * MONGODB_URI_TEMPLATE is configured with {PASSWORD} as the placeholder:
 *   node mongo.js yourpassword
 *   node mongo.js yourpassword "Anna" "040-123456"
 */
const run = async () => {
  const args = process.argv.slice(2)
  let uri = process.env.MONGODB_URI
  let commandArgs = args

  if (uri) {
    // Secure .env-based connection is preferred. Also accept the exact
    // course invocation shape (password, name, number) for compatibility;
    // the password argument is ignored because credentials come from .env.
    if (args.length === 1) commandArgs = []
    if (args.length === 3) commandArgs = args.slice(1)
  } else if (process.env.MONGODB_URI_TEMPLATE) {
    const password = args.shift()
    if (!password) {
      throw new Error('Provide the MongoDB password as the first argument')
    }
    uri = process.env.MONGODB_URI_TEMPLATE.replace(
      '{PASSWORD}',
      encodeURIComponent(password),
    )
    commandArgs = args
  }

  if (!uri) {
    throw new Error('Set MONGODB_URI or MONGODB_URI_TEMPLATE in .env')
  }

  await mongoose.connect(uri)

  try {
    if (commandArgs.length === 0) {
      const persons = await Person.find({})
      console.log('phonebook:')
      persons.forEach((person) => console.log(`${person.name} ${person.number}`))
      return
    }

    if (commandArgs.length !== 2) {
      throw new Error('Usage: node mongo.js [password] [name] [number]')
    }

    const [name, number] = commandArgs
    const person = new Person({ name, number })
    await person.save()
    console.log(`added ${name} number ${number} to phonebook`)
  } finally {
    await mongoose.connection.close()
  }
}

run().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
