import React from 'react'

interface PerformanceGaugesProps {
  performance: {
    rpm?: { current: number; max: number; redline: number }
    engineTemp?: { current: number; max: number }
    fuel?: { current: number; max: number }
    voltage?: { current: number; max: number }
    power?: { current: number; max: number }
  }
}

const PerformanceGauges: React.FC<PerformanceGaugesProps> = ({ performance }) => {
  // Default values
  const rpm = performance.rpm || { current: 8200, max: 12000, redline: 11000 }
  const engineTemp = performance.engineTemp || { current: 90, max: 140 }
  const fuel = performance.fuel || { current: 60, max: 100 }
  const voltage = performance.voltage || { current: 816, max: 1000 }
  const power = performance.power || { current: 650, max: 900 }

  const HorizontalBar: React.FC<{
    min: number
    max: number
    value: number
    label: string
    unit: string
    criticalValue?: number
    fillColor?: string
    warningThreshold?: number
  }> = ({ min, max, value, label, unit, criticalValue, fillColor = '#00ffc7', warningThreshold }) => {
    const percentage = Math.min(((value - min) / (max - min)) * 100, 100)

    const barColor = criticalValue && value >= criticalValue ? '#ff3b30'
      : warningThreshold && value >= warningThreshold ? '#ff9500'
      : fillColor

    const segments = Array.from({ length: 20 }, (_, i) => {
      const isActive = (i / 20) * 100 <= percentage
      return (
        <div 
          key={i}
          style={{ 
            width: '2px',
            height: '100%',
            background: isActive ? barColor : 'rgba(255,255,255,0.15)',
            marginRight: '1px'
          }}
        />
      )
    })

    return (
      <div style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
          <span style={{ color: '#fff', fontSize: '0.8rem' }}>{label}</span>
          <span style={{ color: barColor, fontSize: '0.9rem' }}>{value}{unit}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', height: '4px' }}>
          {segments}
          {criticalValue && (
            <div 
              style={{
                position: 'absolute',
                left: `${(criticalValue - min) / (max - min) * 100}%`,
                width: '1px',
                height: '8px',
                background: '#ff3b30'
              }}
            />
          )}
        </div>
        <div style={{ fontSize: '0.6rem', color: '#666', marginTop: '0.125rem' }}>
          {min} - {max}
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="component-card">
        <h4 style={{ marginBottom: '1.25rem' }}>
          PERFORMANCE
        </h4>

        <HorizontalBar
          min={0}
          max={rpm.max}
          value={rpm.current}
          label="RPM"
          unit=""
          criticalValue={rpm.redline / rpm.max * rpm.max}
          fillColor="#00ffc7"
          warningThreshold={rpm.redline * 0.85}
        />

        <HorizontalBar
          min={0}
          max={engineTemp.max}
          value={engineTemp.current}
          label="ENGINE TEMP"
          unit="°C"
          criticalValue={engineTemp.max * 0.9}
          fillColor="#ff9500"
          warningThreshold={engineTemp.max * 0.7}
        />

        <HorizontalBar
          min={0}
          max={fuel.max}
          value={fuel.current}
          label="FUEL"
          unit="%"
          criticalValue={fuel.max * 0.15}
          fillColor={fuel.current < fuel.max * 0.4 ? '#ff3b30' : (fuel.current < fuel.max * 0.8 ? '#ff9500' : '#00ffc7')}
          warningThreshold={fuel.max * 0.8}
        />

        <HorizontalBar
          min={0}
          max={voltage.max}
          value={voltage.current}
          label="VOLTAGE"
          unit="V"
        />

        <HorizontalBar
          min={0}
          max={power.max}
          value={power.current}
          label="POWER"
          unit="kW"
          criticalValue={power.max * 0.9001}
          fillColor={power.current >= power.max * 0.85 ? '#ff3b30' : '#00ffc7'}
          warningThreshold={power.max * 0.7}
        />
      </div>
    </>
  )
}

export default PerformanceGauges
