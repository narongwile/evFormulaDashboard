import React from 'react'

interface WeatherDataProps {
  data: {
    weather?: {
      temperature?: number
      humidity?: number
      pressure?: number
      windSpeed?: number
      cloudCover?: number
    }
  }
}

const WeatherData: React.FC<WeatherDataProps> = ({ data }) => {
  const weather = data.weather || {
    temperature: 23.4,
    humidity: 75,
    pressure: 650,
    windSpeed: 7.0,
    cloudCover: 13
  }

  return (
    <div className="component-card">
      <h4 style={{ marginBottom: '1rem', textAlign: 'center' }}>WEATHER</h4>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', color: '#999' }}>Air Temperature</span>
          <strong style={{ color: '#00ffc7' }}>{weather.temperature}°c</strong>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', color: '#999' }}>Humidity</span>
          <strong style={{ color: '#00ffc7' }}>{weather.humidity}%</strong>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', color: '#999' }}>Pressure</span>
          <strong style={{ color: '#00ffc7' }}>{weather.pressure} mb</strong>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', color: '#999' }}>Wind Speed</span>
          <strong style={{ color: '#00ffc7' }}>{weather.windSpeed} km/h</strong>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', color: '#999' }}>Cloud Cover</span>
          <strong style={{ color: '#00ffc7' }}>{weather.cloudCover}%</strong>
        </div>
      </div>
    </div>
  )
}

export default WeatherData
