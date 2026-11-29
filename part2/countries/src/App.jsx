import { useEffect, useState } from 'react'
import Country from './components/Country.jsx'
import CountryList from './components/CountryList.jsx'
import countryService from './services/countries.js'

const App = () => {
  const [countries, setCountries] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCountryCode, setSelectedCountryCode] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    countryService
      .getAll()
      .then((initialCountries) => {
        if (!cancelled) {
          setCountries(initialCountries)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Could not load country data.')
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [])

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value)
    setSelectedCountryCode(null)
  }

  const normalizedSearch = searchTerm.trim().toLocaleLowerCase()
  const countriesToShow = normalizedSearch
    ? countries.filter((country) =>
        country.name.common.toLocaleLowerCase().includes(normalizedSearch),
      )
    : countries

  const selectedCountry = countriesToShow.find(
    (country) => country.cca3 === selectedCountryCode,
  )

  let content = null

  if (loading) {
    content = <p>Loading countries...</p>
  } else if (error) {
    content = <p>{error}</p>
  } else if (normalizedSearch && countriesToShow.length === 0) {
    content = <p>No matching countries found.</p>
  } else if (countriesToShow.length > 10) {
    content = <p>Too many matches, specify another filter.</p>
  } else if (selectedCountry) {
    content = <Country country={selectedCountry} />
  } else if (countriesToShow.length === 1) {
    content = <Country country={countriesToShow[0]} />
  } else if (countriesToShow.length > 1) {
    content = (
      <CountryList
        countries={countriesToShow}
        onShow={setSelectedCountryCode}
      />
    )
  }

  return (
    <div>
      <div>
        find countries <input value={searchTerm} onChange={handleSearchChange} />
      </div>
      {content}
      <p>Country data: University of Helsinki REST Countries API.</p>
      <p>Weather data: Open-Meteo.</p>
    </div>
  )
}

export default App
