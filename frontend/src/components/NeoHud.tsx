import React from 'react'

interface NeoHudProps {
  data: any
}

const boxStyle: React.CSSProperties = {
  border: '1px solid var(--hud-blue-25)',
  borderRadius: '10px',
  padding: '10px',
  position: 'relative'
}

const labelStyle: React.CSSProperties = {
  color: 'var(--hud-blue)',
  fontSize: '0.7rem',
  letterSpacing: '1px',
  textTransform: 'uppercase',
  opacity: 0.9
}

const valueStyle: React.CSSProperties = {
  color: 'var(--hud-blue)',
  textShadow: '0 0 8px var(--hud-blue)',
  fontWeight: 800
}

const smallValue: React.CSSProperties = {
  ...valueStyle,
  fontSize: '0.95rem'
}

const NeoHud: React.FC<NeoHudProps> = ({ data }) => {
  const speedKph = data?.carStatus?.speed?.kph ?? 0
  const speedMph = data?.carStatus?.speed?.mph ?? 0
  const rpm = data?.carStatus?.rpm ?? 0

  const rpmPct = Math.min(100, Math.max(0, (rpm / (data?.performance?.rpm?.max || 12000)) * 100))
  const throttle = Math.min(100, Math.round(rpmPct * 0.8))
  const brake = Math.max(0, Math.round(100 - rpmPct))

  const compound = (name: string) => (
    <div style={{ ...boxStyle, textAlign: 'center' }}>
      <div style={{ ...labelStyle, marginBottom: '6px' }}>{name}</div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '6px' }}>
        <div className="hud-tyre" />
        <div className="hud-tyre" />
        <div className="hud-tyre" />
        <div className="hud-tyre" />
      </div>
    </div>
  )

  return (
    <div className="component-card hud-card" style={{ gridColumn: '1 / -1', padding: '16px' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr 1fr',
          gap: '12px'
        }}
      >
        {/* Left cluster: speed + pedals */}
        <div style={{ ...boxStyle, display: 'grid', gridTemplateRows: 'auto 1fr auto', gap: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div style={labelStyle}>Speed</div>
            <div style={labelStyle}>RPM</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'end', justifyContent: 'space-between', gap: '16px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ ...valueStyle, fontSize: '3rem', lineHeight: 1 }}>{Math.round(speedKph)}</div>
              <div style={{ ...smallValue, opacity: 0.8 }}>{Math.round(speedMph)} MPH</div>
            </div>

            <div style={{ flex: 1, display: 'flex', justifyContent: 'center', gap: '28px' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ ...labelStyle, marginBottom: 6 }}>Brake</div>
                <div className="hud-bar" style={{ height: 120 }}>
                  <div className="hud-bar-fill hud-red" style={{ height: `${brake}%` }} />
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ ...labelStyle, marginBottom: 6 }}>Throttle</div>
                <div className="hud-bar" style={{ height: 120 }}>
                  <div className="hud-bar-fill" style={{ height: `${throttle}%` }} />
                </div>
              </div>
            </div>
          </div>
          <div style={{ ...smallValue, textAlign: 'right' }}>{rpm.toLocaleString()} rpm</div>
        </div>

        {/* Middle cluster: car quick metrics */}
        <div style={{ display: 'grid', gap: '12px' }}>
          <div style={boxStyle}>
            <div style={labelStyle}>Traction</div>
            <div style={{ display: 'flex', gap: '6px', marginTop: 8 }}>
              {Array.from({ length: 10 }).map((_, i) => (
                <span key={i} className={`hud-tick ${i < 6 ? 'active' : ''}`} />
              ))}
            </div>
          </div>

          <div style={boxStyle}>
            <div style={labelStyle}>Tyre Wear</div>
            <div style={{ display: 'flex', gap: '6px', marginTop: 8 }}>
              {['frontLeft', 'frontRight', 'rearLeft', 'rearRight'].map((k) => (
                <div key={k} style={{ flex: 1, height: 10 }} className="hud-wear" />
              ))}
            </div>
          </div>

          <div style={{ ...boxStyle, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <div>
              <div style={labelStyle}>ERS</div>
              <div style={{ height: 8 }} className="hud-progress">
                <div style={{ width: '62%' }} />
              </div>
            </div>
            <div>
              <div style={labelStyle}>Fuel</div>
              <div style={{ height: 8 }} className="hud-progress">
                <div style={{ width: `${Math.round((data?.performance?.fuel?.current || 60) / (data?.performance?.fuel?.max || 100) * 100)}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Right cluster: compounds and flags */}
        <div style={{ display: 'grid', gap: '12px' }}>
          {compound('Hard')}
          {compound('Medium')}
          {compound('Soft')}
          <div style={{ ...boxStyle, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={labelStyle}>Flags</div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <div className="hud-flag blue" />
              <div className="hud-flag yellow" />
              <div className="hud-flag green" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NeoHud


