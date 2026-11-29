import { useEffect, useState } from 'react'
import Filter from './components/Filter.jsx'
import PersonForm from './components/PersonForm.jsx'
import Persons from './components/Persons.jsx'
import Notification from './components/Notification.jsx'
import personService from './services/persons.js'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [notification, setNotification] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    personService
      .getAll()
      .then((initialPersons) => {
        if (!cancelled) setPersons(initialPersons)
      })
      .catch((error) => {
        if (!cancelled) {
          setNotification({
            message: error.response?.data?.error || 'Could not load the phonebook.',
            type: 'error',
          })
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!notification) return undefined
    const timeoutId = window.setTimeout(() => setNotification(null), 5000)
    return () => window.clearTimeout(timeoutId)
  }, [notification])

  const handleNameChange = (event) => setNewName(event.target.value)
  const handleNumberChange = (event) => setNewNumber(event.target.value)
  const handleFilterChange = (event) => setFilter(event.target.value)

  const addPerson = async (event) => {
    event.preventDefault()
    const name = newName.trim()
    const number = newNumber.trim()

    if (!name || !number) return

    const existingPerson = persons.find(
      (person) => person.name.toLocaleLowerCase() === name.toLocaleLowerCase(),
    )

    if (existingPerson) {
      const shouldUpdate = window.confirm(
        `${existingPerson.name} is already added to phonebook. Replace the old number with a new one?`,
      )
      if (!shouldUpdate) return

      try {
        const returnedPerson = await personService.update(existingPerson.id, {
          ...existingPerson,
          number,
        })
        setPersons((currentPersons) => currentPersons.map((person) =>
          person.id === existingPerson.id ? returnedPerson : person,
        ))
        setNotification({ message: `Updated ${returnedPerson.name}`, type: 'success' })
        setNewName('')
        setNewNumber('')
      } catch (error) {
        if (error.response?.status === 404) {
          setPersons((currentPersons) => currentPersons.filter(
            (person) => person.id !== existingPerson.id,
          ))
        }
        setNotification({
          message: error.response?.data?.error || `Could not update ${existingPerson.name}.`,
          type: 'error',
        })
      }
      return
    }

    try {
      const returnedPerson = await personService.create({ name, number })
      setPersons((currentPersons) => currentPersons.concat(returnedPerson))
      setNotification({ message: `Added ${returnedPerson.name}`, type: 'success' })
      setNewName('')
      setNewNumber('')
    } catch (error) {
      setNotification({
        message: error.response?.data?.error || `Could not add ${name}.`,
        type: 'error',
      })
    }
  }

  const deletePerson = async (person) => {
    if (!window.confirm(`Delete ${person.name}?`)) return

    try {
      await personService.remove(person.id)
      setPersons((currentPersons) => currentPersons.filter(
        (currentPerson) => currentPerson.id !== person.id,
      ))
      setNotification({ message: `Deleted ${person.name}`, type: 'success' })
    } catch (error) {
      if (error.response?.status === 404) {
        setPersons((currentPersons) => currentPersons.filter(
          (currentPerson) => currentPerson.id !== person.id,
        ))
      }
      setNotification({
        message: error.response?.data?.error || `Could not delete ${person.name}.`,
        type: 'error',
      })
    }
  }

  const personsToShow = persons.filter((person) =>
    person.name.toLocaleLowerCase().includes(filter.toLocaleLowerCase()),
  )

  return (
    <main>
      <h2>Phonebook</h2>
      <Notification notification={notification} />

      <Filter filter={filter} onChange={handleFilterChange} />
      <h3>Add a new</h3>
      <PersonForm
        onSubmit={addPerson}
        newName={newName}
        onNameChange={handleNameChange}
        newNumber={newNumber}
        onNumberChange={handleNumberChange}
      />

      <h3>Numbers</h3>
      {loading
        ? <p>Loading phonebook...</p>
        : <Persons persons={personsToShow} onDelete={deletePerson} />}
    </main>
  )
}

export default App
