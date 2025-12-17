import React from 'react'

interface CarDiagramProps {
  children?: React.ReactNode
}

const CarDiagram: React.FC<CarDiagramProps> = ({ children }) => {
  return (
    <div className="component-card" style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      minHeight: '300px',
      background: 'radial-gradient(circle at center, rgba(0, 255, 199, 0.05) 0%, transparent 70%)'
    }}>
      {/* Car overhead view outline with sensors */}
      <svg 
        viewBox="0 0 400 200" 
        style={{ width: '100%', height: '200px', filter: 'drop-shadow(0 0 20px #00ffc7)' }}
      >
        {/* Car chassis */}
        <rect 
          x="80" y="80" 
          width="240" height="40" 
          fill="none" 
          stroke="#00ffc7" 
          strokeWidth="2"
          rx="20"
        />
        
        {/* Differential */}
        <rect
          x="130"
          y="70"
          width="140"
          height="60"
          fill="rgba(0, 255, 199, 0.1)"
          stroke="#00ffc7"
          strokeWidth="1"
          rx="10"
        />
        
        {/* Wheels with highlighted positions */}
        <g>
          {/* Front left wheel */}
          <circle 
            cx="100" 
            cy="90" 
            r="20" 
            fill="rgba(255, 255, 255, 0.05)" 
            stroke="#ff3b30" 
            strokeWidth="2"
          />
          <circle cx="100" cy="90" r="8" fill="#00ffc7" />
          
          {/* Front right wheel */}
          <circle 
            cx="300" 
            cy="90" 
            r="20" 
            fill="rgba(255, 255, 255, 0.05)" 
            stroke="#00ffc7" 
            strokeWidth="2"
          />
          <circle cx="300" cy="90" r="8" fill="#00ffc7" />
          
          {/* Rear left wheel */}
          <circle 
            cx="100" 
            cy="130" 
            r="20" 
            fill="rgba(255, 255, 255, 0.05)" 
            stroke="#ff3b30" 
            strokeWidth="2"
          />
          <circle cx="100" cy="130" r="8" fill="#00ffc7" />
          
          {/* Rear right wheel */}
          <circle 
            cx="300" 
            cy="130" 
            r="20" 
            fill="rgba(255, 255, 255, 0.05)" 
            stroke="#00ffc7" 
            strokeWidth="2"
          />
          <circle cx="300" cy="130" r="8" fill="#00ffc7" />
        </g>
        
        {/* Suspension components */}
        <path
          d="M 90 88 L 90 60 M 90 62 L 90 65 M 90 68 L 85 73 Q 90 78 95 73"
          stroke="#00ffc7"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M 290 88 L 290 60 M 290 62 L 290 65 M 290 68 L 285 73 Q 290 78 295 73"
          stroke="#00ffc7"
          strokeWidth="1"
          fill="none"
        />
        
        {/* Brake calipers visualization */}
        <g transform="translate(75, 88)">
          <rect
            width="8"
            height="4"
            fill="rgba(255, 100, 100, 0.5)"
            strokeWidth="0.5"
          />
        </g>
        <g transform="translate(85, 88)">
          <rect
            width="8"
            height="4"
            fill="rgba(255, 100, 100, 0.5)"
            strokeWidth="0.5"
          />
        </g>
        <g transform="translate(275, 88)">
          <rect
            width="8"
            height="4"
            fill="rgba(255, 100, 100, 0.5)"
            strokeWidth="0.5"
          />
        </g>
        <g transform="translate(285, 88)">
          <rect
            width="8"
            height="4"
            fill="rgba(255, 100, 100, 0.5)"
            strokeWidth="0.5"
          />
        </g>
        
        {/* Power unit outline */}
        <ellipse 
          cx="200" cy="105" 
          rx="80" ry="20" 
          fill="none" 
          stroke="#00d4ff" 
          strokeWidth="1.5"
          strokeDasharray="5,3"
        />
        
        <text x="200" y="105" textAnchor="middle" fill="#ffffff" fontSize="12">
          Electric Motor
        </text>
      </svg>
      
      {children}
    </div>
  )
}

export default CarDiagram
