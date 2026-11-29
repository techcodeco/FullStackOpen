import { useEffect, useState } from 'react'
import weatherService from '../services/weather.js'

const weatherDescriptions = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  56: 'Light freezing drizzle',
  57: 'Dense freezing drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  66: 'Light freezing rain',
  67: 'Heavy freezing rain',
  71: 'Slight snow fall',
  73: 'Moderate snow fall',
  75: 'Heavy snow fall',
  77: 'Snow grains',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail',
}

const Weather = ({ capital, countryCode }) => {
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    setWeather(null)
    setError('')
    setLoading(true)

    weatherService
      .getCurrentWeather(capital, countryCode)
      .then((result) => {
        if (!cancelled) {
          setWeather(result)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Weather information is currently unavailable.')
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
  }, [capital, countryCode])

  if (loading) {
    return <p>Loading weather...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  if (!weather) {
    return null
  }

  const current = weather.current
  const description = weatherDescriptions[current.weather_code] || 'Unknown conditions'

  return (
    <div>
      <h4>Weather in {weather.location.name}</h4>
      <p>Temperature: {current.temperature_2m} {weather.units.temperature_2m}</p>
      <p>Feels like: {current.apparent_temperature} {weather.units.apparent_temperature}</p>
      <p>Condition: {description}</p>
      <p>Humidity: {current.relative_humidity_2m} {weather.units.relative_humidity_2m}</p>
      <p>Wind: {current.wind_speed_10m} {weather.units.wind_speed_10m}</p>
    </div>
  )
}

export default Weather
