import React, { useState } from 'react'

interface ControlsPanelProps {}

const ControlsPanel: React.FC<ControlsPanelProps> = () => {
  const [slides, setSlides] = useState<Record<string, number>>({
    traction: 5,
    tireStress: 3,
    asphaltGrip: 2,
    braking: 3,
    abrasion: 2,
    lateral: 1,
    trackEvolution: 3,
    downforce: 3
  })

  const updateSlide = (control: string, value: number) => {
    setSlides(prev => ({ ...prev, [control]: value }))
  }

  const ControlSlide: React.FC<{
    value: number
    onChange: (value: number) => void
    label: string
    min?: number
    max?: number
  }> = ({ value, onChange, label, min = 1, max = 5 }) => {
    return (
      <div style={{ marginBottom: '1rem', padding: '0.5rem 0' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          marginBottom: '0.5rem',
          alignItems: 'center'
        }}>
          <span style={{ fontSize: '0.7rem', color: '#999', fontWeight: 'bold' }}>
            {label.toUpperCase()}
          </span>
          <span style={{ color: '#00ffc7' }}>{value}</span>
        </div>
        <div 
          style={{ 
            display: 'flex', 
            background: 'rgba(255, 255, 255, 0.15)',
            borderRadius: '6px',
            height: '4px'
          }}
        >
          {Array.from([1, 2, 3, 4, 5]).map((_, index) => (
            <div 
              style={{ 
                position: 'relative' 
              }}
              key={index}
            >
              <button
                onClick={() => onChange(index + 1)}
                style={{
                  width: 'calc(100% - 2px)',
                  height: '4px',
                  background: (value > index) ? '#00ffc7' : 'transparent',
                  border: value > index ? 'none' : '1px solid rgba(255, 255, 255, 0.2)',
                  cursor: 'pointer',
                  transition: '0.15s ease',
                  margin: '0 1px',
                  borderRadius: '2px'
                }}
              />
              {value > index && (
                <div style={{
                  position: 'absolute',
                  top: '-1px',
                  right: '2px',
                  width: '4px',
                  height: '8px',
                  background: '#fff',
                  borderRadius: '2px',
                  boxShadow: '0 0 6px #00ffc7'
                }} />
              )}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="component-card">
      <h4 style={{ marginBottom: '1rem', textAlign: 'center', color: '#fff' }}>
        CAR CONTROLS
      </h4>

      <ControlSlide
        value={slides.traction}
        onChange={(v) => updateSlide('traction', v)}
        label='TRACTION'
      />
      <ControlSlide
        value={slides.tireStress}
        onChange={(v) => updateSlide('tireStress', v)}
        label='TIRE STRESS'
      />
      <ControlSlide
        value={slides.asphaltGrip}
        onChange={(v) => updateSlide('asphaltGrip', v)}
        label='ASPHALT GRIP'
      />
      <ControlSlide
        value={slides.braking}
        onChange={(v) => updateSlide('braking', v)}
        label='BRAKING'
      />
      <ControlSlide
        value={slides.abrasion}
        onChange={(v) => updateSlide('abrasion', v)}
        label='ASPHALT ABRASION'
      />
      <ControlSlide
        value={slides.lateral}
        onChange={(v) => updateSlide('lateral', v)}
        label='LATERAL'
      />
      <ControlSlide
        value={slides.trackEvolution}
        onChange={(v) => updateSlide('trackEvolution', v)}
        label='TRACK EVOLUTION'
      />
      <ControlSlide
        value={slides.downforce}
        onChange={(v) => updateSlide('downforce', v)}
        label='DOWNFORCE'
      />
    </div>
  )
}

export default ControlsPanel
