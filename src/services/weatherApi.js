import axios from 'axios'

const codeLabels = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  71: 'Slight snow',
  80: 'Rain showers',
  95: 'Thunderstorm',
}

export const fallbackWeather = {
  location: 'New Delhi',
  temperature: 32,
  apparentTemperature: 35,
  humidity: 42,
  pressure: 1006,
  windSpeed: 11,
  condition: 'Partly cloudy',
  updatedAt: new Date().toISOString(),
}

export async function fetchCurrentWeather(coords) {
  const latitude = coords?.latitude ?? 28.6139
  const longitude = coords?.longitude ?? 77.209

  const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
    params: {
      latitude,
      longitude,
      current:
        'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,surface_pressure,wind_speed_10m',
      timezone: 'auto',
    },
  })

  const current = response.data.current

  return {
    location: coords?.label || 'Current location',
    temperature: Math.round(current.temperature_2m),
    apparentTemperature: Math.round(current.apparent_temperature),
    humidity: current.relative_humidity_2m,
    pressure: Math.round(current.surface_pressure),
    windSpeed: Math.round(current.wind_speed_10m),
    condition: codeLabels[current.weather_code] || 'Live weather',
    updatedAt: current.time,
  }
}
