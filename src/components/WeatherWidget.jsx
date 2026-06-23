import { useEffect, useState } from 'react'
import { CloudSun, Droplets, Gauge, MapPin, Wind } from 'lucide-react'
import { fallbackWeather, fetchCurrentWeather } from '../services/weatherApi'

const getCoordinates = () =>
  new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(null)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) =>
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          label: 'Your location',
        }),
      () => resolve(null),
      { enableHighAccuracy: false, timeout: 4000, maximumAge: 600000 },
    )
  })

function WeatherWidget() {
  const [weather, setWeather] = useState(fallbackWeather)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let mounted = true

    const loadWeather = async () => {
      try {
        const coords = await getCoordinates()
        const data = await fetchCurrentWeather(coords)
        if (mounted) {
          setWeather(data)
          setStatus('live')
        }
      } catch {
        if (mounted) {
          setWeather(fallbackWeather)
          setStatus('fallback')
        }
      }
    }

    loadWeather()

    return () => {
      mounted = false
    }
  }, [])

  return (
    <section className="widget weather-widget">
      <div className="widget-heading">
        <div>
          <p className="widget-label">Weather</p>
          <h2>{weather.condition}</h2>
        </div>
        <CloudSun size={30} />
      </div>

      <div className="weather-widget__main">
        <span>{weather.temperature}</span>
        <sup>deg C</sup>
      </div>

      <div className="weather-widget__meta">
        <span>
          <MapPin size={16} />
          {weather.location}
        </span>
        <span className={`status-pill status-pill--${status}`}>
          {status === 'live' ? 'Live API' : status === 'loading' ? 'Loading' : 'Fallback'}
        </span>
      </div>

      <div className="metric-grid">
        <span>
          <Droplets size={18} />
          <strong>{weather.humidity}%</strong>
          Humidity
        </span>
        <span>
          <Gauge size={18} />
          <strong>{weather.pressure}</strong>
          Pressure
        </span>
        <span>
          <Wind size={18} />
          <strong>{weather.windSpeed} km/h</strong>
          Wind
        </span>
      </div>
    </section>
  )
}

export default WeatherWidget
