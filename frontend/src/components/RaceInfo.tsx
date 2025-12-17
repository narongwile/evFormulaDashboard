import React from 'react'

interface RaceInfoProps {
  race: {
    position?: string
    lap?: number
    speed?: any
  }
}

const RaceInfo: React.FC<RaceInfoProps> = ({ race }) => {
  return (
    <div className="component-card" style={{ padding: '1.25rem' }}>
      <h4 style={{ marginBottom: '0.75rem', textAlign: 'center' }}>
        CIRCUIT & RACE DATA
      </h4>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridGap: '1rem' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ color: '#00ffc7' }}>
            Lap Speed
          </div>
          <div style={{ 
            fontSize: '1.2rem', 
            fontWeight: 900,
            marginTop: '0.25rem' 
          }}>
            {(race.speed?.kph || 287).toFixed(0)} <span className="unit">KM/H</span>
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div style={{ color: '#00ffc7' }}>
            Lap
          </div>
          <div style={{ 
            fontSize: '1.2rem', 
            fontWeight: 900,
            marginTop: '0.25rem'
          }}>
            {race.lap || 16}
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div style={{ color: '#00ffc7' }}>
            Circuit
          </div>
          <div style={{ 
            fontSize: '1rem', 
            fontWeight: 900,
            marginTop: '0.25rem',
            color: '#fff'
          }}>
            {race.position || 'P1'}
          </div>
        </div>
      </div>

      {/* Simple track segment visualization */}
      <div 
        style={{
          marginTop: '1rem',
          height: '40px',
          background: 'linear-gradient(135deg, #161616 0%, #00ffc7 50%, #161616 100%)',
          borderRadius: '20px',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div 
          style={{
            position: 'absolute',
            width: '6px',
            height: '6px',
            background: '#fff',
            borderRadius: '50%',
            top: '50%',
            left: `calc(30% - 6px)`,
            transform: 'translateY(-50%)',
            animation: 'floatPosition 3s ease infinite',
            boxShadow: '0 0 10px #fff'
          }}
        />
      </div>
    </div>
  )
}

export default RaceInfo
