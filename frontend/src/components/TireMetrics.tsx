import React from 'react'

interface TireMetricsProps {
  tires: {
    frontLeft: { temp: number; pressure: number; status: string }
    frontRight: { temp: number; pressure: number; status: string }
    rearLeft: { temp: number; pressure: number; status: string }
    rearRight: { temp: number; pressure: number; status: string }
  }
}

const TireMetrics: React.FC<TireMetricsProps> = ({ tires }) => {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'good':
        return '#00ffc7'
      case 'warning':
        return '#ff9500'
      case 'critical':
      case 'bad':
        return '#ff3b30'
      default:
        return '#999'
    }
  }

  const TireData: React.FC<{ 
    data: { temp: number; pressure: number; status: string }
    label: string
    variant: 'frontLeft' | 'frontRight' | 'rearLeft' | 'rearRight'
  }> = ({ data, label, variant }) => (
    <div 
      style={{
        position: 'absolute',
        padding: '8px 16px',
        background: 'rgba(0, 0, 0, 0.8)',
        borderRadius: '6px',
        backdropFilter: 'blur(6px)',
        border: `1px solid ${getStatusColor(data.status)}`,
        zIndex: 10,
        minWidth: '100px'
      }}
      data-variant={variant}
    >
      <div style={{ fontSize: '0.7rem', color: '#999', fontWeight: 'bold', marginBottom: '2px' }}>
        {label}
      </div>
      <div style={{ fontSize: '0.8rem', color: getStatusColor(data.status), marginBottom: '1px' }}>
        {data.temp}°C
      </div>
      <div style={{ fontSize: '0.8rem', color: getStatusColor(data.status) }}>
        {data.pressure} bar
      </div>
    </div>
  )

  return (
    <div style={{ position: 'absolute', width: '100%', height: '100%' }}>
      <TireData 
        data={tires.frontLeft} 
        label="FL TIRE" 
        variant="frontLeft"
        style={{ top: '20px', left: '20px' }}
      />
      <TireData 
        data={tires.frontRight} 
        label="FR TIRE" 
        variant="frontRight"
        style={{ top: '20px', right: '20px' }}
      />
      <TireData 
        data={tires.rearLeft} 
        label="RL TIRE" 
        variant="rearLeft"
        style={{ bottom: '40px', left: '20px' }}
      />
      <TireData 
        data={tires.rearRight} 
        label="RR TIRE" 
        variant="rearRight"
        style={{ bottom: '40px', right: '20px' }}
      />

      <style jsx>{`
        div[data-variant="frontLeft"] {
          top: 20px;
          left: 20px;
        }
        div[data-variant="frontRight"] {
          top: 20px;
          right: 20px;
        }
        div[data-variant="rearLeft"] {
          bottom: 40px;
          left: 20px;
        }
        div[data-variant="rearRight"] {
          bottom: 40px;
          right: 20px;
        }
      `}</style>
    </div>
  )
}

export default TireMetrics
