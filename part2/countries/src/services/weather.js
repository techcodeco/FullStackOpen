import axios from 'axios'

const geocodingUrl = 'https://geocoding-api.open-meteo.com/v1/search'
const forecastUrl = 'https://api.open-meteo.com/v1/forecast'

const getCurrentWeather = async (capital, countryCode) => {
  const locationResponse = await axios.get(geocodingUrl, {
    params: {
      name: capital,
      count: 10,
      language: 'en',
      format: 'json',
      countryCode,
    },
  })

  const locations = locationResponse.data.results || []
  const location =
    locations.find((result) => result.country_code?.toLowerCase() === countryCode?.toLowerCase()) ||
    locations[0]

  if (!location) {
    throw new Error(`Could not find coordinates for ${capital}`)
  }

  const weatherResponse = await axios.get(forecastUrl, {
    params: {
      latitude: location.latitude,
      longitude: location.longitude,
      current: [
        'temperature_2m',
        'relative_humidity_2m',
        'apparent_temperature',
        'is_day',
        'precipitation',
        'weather_code',
        'wind_speed_10m',
      ].join(','),
      timezone: 'auto',
    },
  })

  return {
    location,
    current: weatherResponse.data.current,
    units: weatherResponse.data.current_units,
  }
}

export default { getCurrentWeather }
