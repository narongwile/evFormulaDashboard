import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import { io, Socket } from 'socket.io-client'

interface TelemetryData {
  timestamp: string
  carStatus: {
    speed: { kph: number; mph: number }
    rpm: number
    position: string
    lap: number
    totalLaps: number
  }
  tires: {
    frontLeft: { temp: number; pressure: number; status: string }
    frontRight: { temp: number; pressure: number; status: string }
    rearLeft: { temp: number; pressure: number; status: string }
    rearRight: { temp: number; pressure: number; status: string }
  }
  brakes: {
    frontLeft: { temp: number }
    frontRight: { temp: number }
    rearLeft: { temp: number }
    rearRight: { temp: number }
  }
  driver: {
    name: string
    number: number
    heartRate: { current: number; min: number; max: number }
    breathing: { current: number; min: number; max: number }
    stress: { current: number; min: number; max: number }
  }
  weather: {
    temperature: number
    humidity: number
    pressure: number
    windSpeed: number
    cloudCover: number
  }
  performance: {
    rpm: { current: number; max: number; redline: number }
    engineTemp: { current: number; max: number }
    fuel: { current: number; max: number }
    voltage: { current: number; max: number }
    power: { current: number; max: number }
  }
}

interface WebSocketContextType {
  telemetry: TelemetryData | null
  isConnected: boolean
}

const WebSocketContext = createContext<WebSocketContextType | null>(null)

export const useWebSocket = () => {
  const context = useContext(WebSocketContext)
  if (!context) {
    throw new Error('useWebSocket must be used within a WebSocketProvider')
  }
  return context
}

export const WebSocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [telemetry, setTelemetry] = useState<TelemetryData | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const socketRef = useRef<WebSocket | null>(null)

  useEffect(() => {
    // Create WebSocket connection to backend
    const ws = new WebSocket('ws://localhost:8000/ws')
    socketRef.current = ws

    ws.onopen = () => {
      console.log('Connected to websocket')
      setIsConnected(true)
    }

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)
        setTelemetry(data)
      } catch (error) {
        console.error('Error parsing websocket data:', error)
      }
    }

    ws.onclose = () => {
      console.log('Disconnected from websocket')
      setIsConnected(false)
    }

    ws.onerror = (error) => {
      console.error('WebSocket error:', error)
      setIsConnected(false)
    }

    // Reconnect on disconnect
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && !isConnected) {
        // Attempt to reconnect
        window.location.reload()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      ws.close()
    }
  }, [])

  useEffect(() => {
    // Auto-reconnect logic with exponential backoff
    if (!isConnected) {
      const timeout = setTimeout(() => {
        // Force reconnection
        window.location.reload()
      }, 5000)

      return () => clearTimeout(timeout)
    }
  }, [isConnected])

  return (
    <WebSocketContext.Provider value={{ telemetry, isConnected }}>
      {children}
    </WebSocketContext.Provider>
  )
}
