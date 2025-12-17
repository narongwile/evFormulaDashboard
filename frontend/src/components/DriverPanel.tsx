import React from 'react'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts'
import GaugeChart from '../charts/GaugeChart'

interface DriverPanelProps {
  driver: {
    name: string
    number: number
    heartRate: { current: number; min: number; max: number }
    breathing: { current: number; min: number; max: number }
    stress: { current: number; min: number; max: number }
  }
}

const DriverPanel: React.FC<DriverPanelProps> = ({ driver }) => {
  // Generate dummy time-series data for chart
  const generateTimeSeries = (current: number, min: number, max: number, samples: number = 20) => {
    const data = []
    const timeStep = 100  // ms
    
    for (let i = samples; i > 0; i--) {
      data.push({
        time: -i * timeStep,
        value: current + (Math.random() - 0.5) * (max - min) * 0.2
      })
    }
    return data.reverse()
  }

  const heartRateData = generateTimeSeries(driver.heartRate.current, driver.heartRate.min, driver.heartRate.max)
  const breathingData = generateTimeSeries(driver.breathing.current, driver.breathing.min, driver.breathing.max)
  const stressData = generateTimeSeries(driver.stress.current, driver.stress.min, driver.stress.max)

  return (
    <div className="component-card" style={{ 
      gridRow: 'span 2',
      display: 'flex', 
      flexDirection: 'column', 
      gap: '1.5rem',
      position: 'relative'
    }}>
      {/* Driver header with profile */}
      <div style={{ textAlign: 'left' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: '#00ffc7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#0a0a0b',
            fontWeight: 'bold'
          }}>
            {driver.number}
          </div>
          <div>
            <div style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#fff' }}>
              {driver.name}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#999' }}>
              Driver #{driver.number}
            </div>
          </div>
        </div>
      </div>

      {/* Heart Rate Section */}
      <div>
        <h4 style={{ marginBottom: '0.5rem', color: '#fff', fontSize: '0.9rem' }}>
          HEART RATE
        </h4>
        
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem', alignItems: 'center' }}>
          {/* Heart rate chart */}
          <ResponsiveContainer width="100%" height={60}>
            <LineChart data={heartRateData}>
              <XAxis dataKey="time" hide />
              <YAxis hide domain={[driver.heartRate.min - 10, driver.heartRate.max + 10]} />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#ff3b30"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
          
          {/* Heart rate gauge */}
          <GaugeChart 
            color="#ff3b30" 
            value={driver.heartRate.current} 
            unit="BPM"
            size="gauge"
          />
        </div>

        <div style={{ 
          display: 'flex', 
          gap: '1rem', 
          marginTop: '0.25rem',
          fontSize: '0.7rem',
          color: '#aaa'
        }}>
          <span>Highest: {driver.heartRate.max} bpm</span>
          <span>Lowest: {driver.heartRate.min} bpm</span>
        </div>
      </div>

      {/* Breathing Section */}
      <div>
        <h4 style={{ marginBottom: '0.5rem', color: '#fff', fontSize: '0.9rem' }}>
          BREATHS PER MINUTE
        </h4>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem', alignItems: 'center' }}>
          <ResponsiveContainer width="100%" height={60}>
            <LineChart data={breathingData}>
              <XAxis dataKey="time" hide />
              <YAxis hide domain={[driver.breathing.min - 2, driver.breathing.max + 2]} />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#00d4ff"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>

          <GaugeChart 
            color="#00d4ff" 
            value={driver.breathing.current} 
            unit=""
            size="gauge"
          />
        </div>

        <div style={{ 
          display: 'flex', 
          gap: '1rem', 
          marginTop: '0.25rem',
          fontSize: '0.7rem',
          color: '#aaa'
        }}>
          <span>Highest: {driver.breathing.max}</span>
          <span>Lowest: {driver.breathing.min}</span>
        </div>
      </div>

      {/* Stress Level Section */}
      <div>
        <h4 style={{ marginBottom: '0.5rem', color: '#fff', fontSize: '0.9rem' }}>
          STRESS LEVEL
        </h4>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem', alignItems: 'center' }}>
          <ResponsiveContainer width="100%" height={60}>
            <LineChart data={stressData}>
              <XAxis dataKey="time" hide />
              <YAxis hide domain={[driver.stress.min - 5, driver.stress.max + 5]} />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#ff9500"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>

          <GaugeChart 
            color="#ff9500" 
            value={driver.stress.current} 
            unit=""
            size="gauge"
          />
        </div>

        <div style={{ 
          display: 'flex', 
          gap: '1rem', 
          marginTop: '0.25rem',
          fontSize: '0.7rem',
          color: '#aaa'
        }}>
          <span>Highest: {driver.stress.max}</span>
          <span>Lowest: {driver.stress.min}</span>
        </div>
      </div>
    </div>
  )
}

export default DriverPanel
