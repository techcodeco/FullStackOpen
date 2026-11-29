import Weather from './Weather.jsx'

const Country = ({ country }) => {
  const capital = country.capital?.[0]
  const languages = country.languages ? Object.values(country.languages) : []

  return (
    <div>
      <h2>{country.name.common}</h2>
      <p>Capital: {capital || 'No capital listed'}</p>
      <p>Area: {country.area?.toLocaleString()} km²</p>

      <h3>Languages</h3>
      <ul>
        {languages.map((language) => (
          <li key={language}>{language}</li>
        ))}
      </ul>

      <img
        src={country.flags?.svg || country.flags?.png}
        alt={country.flags?.alt || `Flag of ${country.name.common}`}
        width="160"
      />

      {capital && <Weather capital={capital} countryCode={country.cca2} />}
    </div>
  )
}

export default Country
