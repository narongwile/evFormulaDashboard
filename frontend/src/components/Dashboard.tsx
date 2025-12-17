import React from 'react'
import Speedometer from './Speedometer'
import CarDiagram from './CarDiagram'
import TireMetrics from './TireMetrics'
import BrakeMetrics from './BrakeMetrics'
import DriverPanel from './DriverPanel'
import StatusPanel from './StatusPanel'
import WeatherData from './WeatherData'
import PerformanceGauges from './PerformanceGauges'
import NeoHud from './NeoHud'
import RaceInfo from './RaceInfo'
import ControlsPanel from './ControlsPanel'
import { useWebSocket } from '../context/WebSocketProvider'

const Dashboard: React.FC = () => {
  const { telemetry, isConnected } = useWebSocket()

  if (!isConnected) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        background: '#0a0a0b',
        color: '#fff'
      }}>
        <div style={{ textAlign: 'center' }}>
          <h2>Connecting to telemetry system...</h2>
          <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid #00ffc7',
            borderTop: 'transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '20px auto'
          }} />
        </div>
      </div>
    )
  }

  const defaultData = {
    carStatus: { speed: { kph: 287, mph: 178 }, rpm: 8200, position: 'P1', lap: 16, totalLaps: 67 },
    tires: {
      frontLeft: { temp: 104, pressure: 1.2, status: 'good' },
      frontRight: { temp: 105, pressure: 1.1, status: 'good' },
      rearLeft: { temp: 113, pressure: 1.2, status: 'warning' },
      rearRight: { temp: 115, pressure: 1.3, status: 'warning' }
    },
    brakes: {
      frontLeft: { temp: 650 },
      frontRight: { temp: 500 },
      rearLeft: { temp: 765 },
      rearRight: { temp: 725 }
    },
    driver: {
      name: 'L. Hamilton',
      number: 44,
      heartRate: { current: 65, min: 48, max: 130 },
      breathing: { current: 12, min: 8, max: 14 },
      stress: { current: 51, min: 45, max: 58 }
    },
    weather: { temperature: 23.4, humidity: 75, pressure: 650, windSpeed: 7, cloudCover: 13 },
    performance: {
      rpm: { current: 8200, max: 12000, redline: 11000 },
      engineTemp: { current: 90, max: 140 },
      fuel: { current: 60, max: 100 },
      voltage: { current: 816, max: 1000 },
      power: { current: 650, max: 900 }
    }
  }

  const data = telemetry?.data ? { ...defaultData, ...telemetry.data } : defaultData

  return (
    <div className="dashboard">
      {/* Neo HUD overlayed section matching attached design */}
      <NeoHud data={data} />
      {/* Left Panel - Start */}
      <StatusPanel data={data} />
      <WeatherData data={data} />
      
      {/* Center Panel - Car and Performance Data */}
      <CarDiagram>
        {data.tires && <TireMetrics tires={data.tires} />}
        {data.brakes && <BrakeMetrics brakes={data.brakes} />}
      </CarDiagram>
      
      <PerformanceGauges performance={data.performance} />
      <RaceInfo race={data.carStatus} />
      
      {/* Bottom Center Controls */}
      <Speedometer 
        speed={data.carStatus.speed}
        rpm={data.carStatus.rpm}
      />
      
      {/* Right Panel - Driver and Controls */}
      <DriverPanel driver={data.driver} />
      <ControlsPanel />
    </div>
  )
}

export default Dashboard
