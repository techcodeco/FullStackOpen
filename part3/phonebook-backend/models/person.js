const mongoose = require('mongoose')

const phoneNumberValidator = (value) => {
  // 3.20: two or three digits, a hyphen, then digits only.
  return /^\d{2,3}-\d+$/.test(value)
}

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'name is required'],
    minlength: [3, 'name must be at least 3 characters long'],
    trim: true,
  },
  number: {
    type: String,
    required: [true, 'number is required'],
    minlength: [8, 'phone number must be at least 8 characters long'],
    validate: {
      validator: phoneNumberValidator,
      message: (props) => `${props.value} is not a valid phone number`,
    },
  },
})

personSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  },
})

module.exports = mongoose.model('Person', personSchema)
