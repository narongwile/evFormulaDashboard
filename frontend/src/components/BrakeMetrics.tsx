import React from 'react'

interface BrakeMetricsProps {
  brakes: {
    frontLeft: { temp: number }
    frontRight: { temp: number }
    rearLeft: { temp: number }
    rearRight: { temp: number }
  }
}

const BrakeMetrics: React.FC<BrakeMetricsProps> = ({ brakes }) => {
  const getBrakeColor = (temp: number) => {
    if (temp > 800) return '#ff3b30'
    if (temp > 700) return '#ff9500'
    return '#00ffc7'
  }

  const BrakeIndicator: React.FC<{ temp: number; label: string }> = ({ temp, label }) => (
    <div 
      style={{ 
        position: 'absolute',
        background: 'rgba(0, 0, 0, 0.8)',
        borderRadius: '4px',
        padding: '4px 8px',
        backdropFilter: 'blur(6px)',
        fontSize: '0.7rem',
        color: getBrakeColor(temp),
        fontWeight: 'bold',
        lineHeight: 1.2
      }}
      data-position={label.split(' ')[0].toLowerCase() + label.split(' ')[1].toLowerCase()}
    >
      <div style={{ fontSize: '0.6rem', color: '#666', marginBottom: '1px' }}>
        {label}
      </div>
      <div>
        {temp}°C
      </div>
    </div>
  )

  // Dispatch to cars diagram relative coordinates
  return (
    <div style={{ position: 'absolute', width: '100%', height: '100%' }}>
      <BrakeIndicator temp={brakes.frontLeft.temp} label="FL BRAKES" />
      <BrakeIndicator temp={brakes.frontRight.temp} label="FR BRAKES" />
      <BrakeIndicator temp={brakes.rearLeft.temp} label="RL BRAKES" />
      <BrakeIndicator temp={brakes.rearRight.temp} label="RR BRAKES" />

      <style jsx>{`
        div[data-position="fl"] { top: 30px; left: 30px; }
        div[data-position="fr"] { top: 30px; right: 30px; }
        div[data-position="rl"] { bottom: 60px; left: 30px; }
        div[data-position="rr"] { bottom: 60px; right: 30px; }
      `}</style>
    </div>
  )
}

export default BrakeMetrics
