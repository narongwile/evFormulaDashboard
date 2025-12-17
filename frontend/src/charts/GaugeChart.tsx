import React from 'react'

interface GaugeChartProps {
  value: number
  color?: string
  unit?: string
  size?: 'gauge' | 'large'
}

const GaugeChart: React.FC<GaugeChartProps> = ({ value, color = '#00ffc7', unit = '', size = 'gauge' }) => {
  const gaugeSize = size === 'large' ? 80 : 40
  const strokeWidth = size === 'gauge' ? 4 : 6
  const radius = (gaugeSize - strokeWidth) / 2

  // Normalize value to percentage (assuming 0-100 range)
  const normalizedValue = Math.min(Math.max(value, 0), 100)
  const strokeDasharray = 2 * Math.PI * radius
  const strokeDashoffset = strokeDasharray - (normalizedValue / 100) * strokeDasharray

  return (
    <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <svg
        width={gaugeSize + 40}
        height={gaugeSize + 20}
        viewBox={`0 0 ${gaugeSize + 40} ${gaugeSize + 20}`}
        style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
      >
        {/* Background arc */}
        <circle
          cx={(gaugeSize + 40) / 2}
          cy={(gaugeSize + 20) / 2}
          r={radius}
          stroke="rgba(255, 255, 255, 0.2)"
          strokeWidth={strokeWidth / 2}
          fill="transparent"
        />

        {/* Value arc */}
        <circle
          cx={(gaugeSize + 40) / 2}
          cy={(gaugeSize + 20) / 2}
          r={radius}
          stroke={color}
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          opacity={0.8}
          filter="url(#glowFilter)"
        />

        <defs>
          <filter id="glowFilter">
            <feGaussianBlur stdDeviation={2} in="SourceGraphic" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Value text */}
      <div
        style={{
          position: 'absolute',
          inset: 0, 
          display: 'flex', 
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          fontSize: size === 'large' ? '1.5rem' : '0.75rem',
          color: color,
          fontWeight: 'bold'
        }}
      >
        {normalizedValue.toFixed(0)}{unit && (
          <span style={{ fontSize: '0.7rem', marginLeft: '0.125rem', opacity: '0.7' }}>
            {unit}
          </span>
        )}
      </div>
    </div>
  )
}

export default GaugeChart
