import React from 'react'
import { GaugeChart } from 'recharts'

interface SpeedometerProps {
  speed: { kph: number; mph: number }
  rpm: number
}

const Speedometer: React.FC<SpeedometerProps> = ({ speed, rpm }) => {
  const rpmPercentage = (rpm / 12000) * 100
  const throttlePosition = Math.min(rpmPercentage * 0.8, 100)
  const brakePosition = Math.max(0, 100 - rpmPercentage)
  
  return (
    <div className="component-card" style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: '2rem' }}>
      <div style={{ textAlign: 'center' }}>
        <div className="speed-display" style={{ color: '#00ffc7', marginBottom: '0.5rem' }}>
          {speed.kph.toFixed(0)}
        </div>
        <div style={{ color: '#999', fontSize: '1rem', fontWeight: 'bold' }}>
          {speed.mph.toFixed(0)} MPH
        </div>
      </div>
      
      {/* Pedal indicators */}
      <div style={{ display: 'flex', alignItems: 'end', gap: '2rem' }}>
        <div style={{ textAlign: 'center', minWidth: '100px' }}>
          <div style={{ fontSize: '0.75rem', color: '#999', marginBottom: '0.25rem' }}>
            BRAKE
          </div>
          <div 
            style={{ 
              width: '20px', 
              height: `${brakePosition}px`,
              backgroundColor: brakePosition > 70 ? '#ff3b30' : brakePosition > 20 ? '#ff9500' : '#333',
              borderRadius: '10px',
              margin: '0 auto'
            }} 
          />
        </div>
        
        <div style={{ textAlign: 'center', minWidth: '100px' }}>
          <div style={{ fontSize: '0.75rem', color: '#999', marginBottom: '0.25rem' }}>
            THROTTLE
          </div>
          <div 
            style={{ 
              width: '20px', 
              height: `${throttlePosition}px`,
              backgroundColor: throttlePosition > 70 ? '#00ffc7' : '#333',
              borderRadius: '10px',
              margin: '0 auto'
            }} 
          />
        </div>
      </div>
      
      {/* Performance indicator */}
      <div style={{ flex: 1, textAlign: 'center' }}>
        <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#00ffc7' }}>
          {rpm.toLocaleString()}
        </div>
        <div style={{ color: '#999', fontSize: '0.8rem' }}>
          RPM
        </div>
        
        <div style={{ 
          width: '100%', 
          height: '8px', 
          background: 'rgba(255,255,255,0.1)', 
          borderRadius: '4px', 
          marginTop: '1rem' 
        }}>
          <div 
            style={{ 
              width: `${Math.min(rpmPercentage, 100)}%`, 
              height: '100%', 
              background: rpm > 10000 ? '#ff3b30' : rpm > 8000 ? '#ff9500' : '#00ffc7',
              borderRadius: '4px'
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default Speedometer
