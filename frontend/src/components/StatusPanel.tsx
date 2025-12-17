import React from 'react'

interface StatusPanelProps {
  data: {
    carStatus?: { position: string; lap: number; totalLaps: number }
    performance?: any
    driver?: any
    race?: any
  }
}

const StatusPanel: React.FC<StatusPanelProps> = ({ data }) => {
  const { carStatus = { position: 'P1', lap: 16, totalLaps: 67 } } = data

  return (
    <>
      {/* Left top: Race Status */}
      <div className="component-card" style={{ textAlign: 'center' }}>
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ fontSize: '0.75rem', color: '#999', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>
            RACE STATUS
          </div>
          <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#00ffc7', marginBottom: '0.5rem' }}>
            {carStatus.position}
          </div>
          <div style={{ fontSize: '1rem', color: '#fff' }}>
            Lap {carStatus.lap}/{carStatus.totalLaps}
          </div>
          <div style={{ 
            display: 'inline-block', 
            marginTop: '0.5rem',
            padding: '0.25rem 0.75rem', 
            borderRadius: '20px',
            background: 'rgba(0, 255, 199, 0.1)',
            border: '1px solid #00ffc7',
            color: '#fff',
            fontSize: '0.8rem'
          }}>
            {((carStatus.lap / carStatus.totalLaps) * 100).toFixed(0)}% Complete
          </div>
        </div>

        {/* Track identifier - positioned for Hockenheim truly */}
        <div style={{ marginBottom: '0.75rem', alignItems: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: '#999', marginBottom: '0.25rem' }}>
            Current Circuit
          </div>
          <div style={{ fontSize: '1rem', fontWeight: 'bold' }}>
            HOCKENHEIM
          </div>
        </div>
      </div>

      {/* Lap Times, Lap Data */}
      <div className="component-card">
        <h4 style={{ marginBottom: '1rem' }}>
          LAP DATA
        </h4>

        <div style={{ marginBottom: '1rem' }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            marginBottom: '0.25rem' 
          }}>
            <span style={{ color: '#999', fontSize: '0.75rem' }}>AMG Lap:</span>
            <strong style={{ color: '#fff' }}>1:21.52</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.25rem' }}>
            <span style={{ color: '#666', fontSize: '0.75rem', marginRight: '0.5rem' }}>Differ</span>
            <span style={{ 
              background: '#ff3b30',
              color: '#fff',
              padding: '0.125rem 0.5rem',
              borderRadius: '14px',
              fontSize: '0.7rem',
              fontWeight: 'bold'
            }}>
              -1.075
            </span>
          </div>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            marginBottom: '0.25rem' 
          }}>
            <span style={{ color: '#999', fontSize: '0.75rem' }}>Best Lap</span>
            <strong style={{ color: '#00d4ff' }}>1:23.05</strong>
          </div>
          <div 
            style={{ 
              width: '100%', 
              height: '4px', 
              background: 'rgba(255, 255, 255, 0.15)',
              borderRadius: '2px',
              overflow: 'hidden',
              marginTop: '0.5rem'
            }}
          >
            <div 
              style={{ 
                width: '40%',
                height: '100%', 
                background: '#00ffc7', 
                borderRadius: '2px' 
              }}
            />
          </div>
        </div>

        <div>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            marginBottom: '0.25rem' 
          }}>
            <span style={{ color: '#999', fontSize: '0.75rem' }}>Circuit Length:</span>
            <span style={{ color: '#fff' }}>5.787 km</span>
          </div>
        </div>
      </div>
    </>
  )
}

export default StatusPanel
