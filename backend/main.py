# EV Formula 1 Real-time Monitoring Dashboard Backend
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import Dict, List, Optional, Any
import asyncio
import json
import logging
from datetime import datetime
import random
import math

from .can_bus.can_manager import CANManager
from .sensors.sensor_manager import SensorManager
from .data_processing.telemetry import TelemetryProcessor
from .websocket.connection_manager import ConnectionManager

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="EV F1 Dashboard API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize managers
can_manager = CANManager()
sensor_manager = SensorManager()
telemetry_processor = TelemetryProcessor()
connection_manager = ConnectionManager()

@app.on_event("startup")
async def startup_event():
    """Initialize data collection and processing streams"""
    logger.info("Starting EV F1 Dashboard Backend...")
    await can_manager.initialize()
    await sensor_manager.initialize()
    
    # Start background tasks
    asyncio.create_task(data_collection_loop())

@app.on_event("shutdown")
async def shutdown_event():
    """Clean up resources"""
    logger.info("Shutting down EV F1 Dashboard...")
    await can_manager.stop()
    await sensor_manager.stop()

# WebSocket endpoint for real-time data
@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await connection_manager.connect(websocket)
    try:
        while True:
            # Send data to client
            await websocket.send_text(json.dumps(await get_latest_telemetry()))
            await asyncio.sleep(0.1)  # 10 Hz update rate
    except WebSocketDisconnect:
        connection_manager.disconnect(websocket)

@app.get("/api/telemetry")
async def get_telemetry():
    """HTTP endpoint for telemetry data"""
    return await get_latest_telemetry()

@app.get("/api/car_status")
async def get_car_status():
    """Current car status and performance metrics"""
    return {
        "speed": {"kph": 287, "mph": 178},
        "rpm": 8200,
        "gear": 7,
        "position": "P1",
        "lap": 16,
        "total_laps": 67,
        "lap_time": "1:21.52",
        "best_lap": "1:23.05",
        "track": "Hockenheim"
    }

@app.get("/api/tires")
async def get_tire_data():
    """Tire telemetry data"""
    return {
        "front_left": {"temp": 104, "pressure": 1.2, "status": "good"},
        "front_right": {"temp": 105, "pressure": 1.1, "status": "good"},
        "rear_left": {"temp": 113, "pressure": 1.2, "status": "warning"},
        "rear_right": {"temp": 115, "pressure": 1.3, "status": "warning"}
    }

@app.get("/api/brakes")
async def get_brake_data():
    """Brake temperature data"""
    return {
        "front_left": {"temp": 650},
        "front_right": {"temp": 500},
        "rear_left": {"temp": 765},
        "rear_right": {"temp": 725}
    }

@app.get("/api/driver")
async def get_driver_bio():
    """Driver biometric data"""
    return {
        "name": "L. Hamilton",
        "number": 44,
        "heart_rate": {"current": 65, "min": 48, "max": 130},
        "breathing": {"current": 12, "min": 8, "max": 14},
        "stress": {"current": 51, "min": 45, "max": 58}
    }

@app.get("/api/weather")
async def get_weather():
    """Current weather conditions"""
    return {
        "temperature": 23.4,
        "humidity": 75,
        "pressure": 650,
        "wind_speed": 7.0,
        "cloud_cover": 13
    }

@app.get("/api/performance")
async def get_performance_metrics():
    """Motor and performance metrics"""
    return {
        "rpm": {"current": 8200, "max": 12000, "redline": 11000},
        "engine_temp": {"current": 90, "max": 140},
        "fuel": {"current": 60, "max": 100},
        "voltage": {"current": 816, "max": 1000},
        "power": {"current": 650, "max": 900}
    }

async def get_latest_telemetry():
    """Get comprehensive telemetry data"""
    # Combine data from all sources
    telemetry = {
        "timestamp": datetime.now().isoformat(),
        "car_status": await get_car_status(),
        "tires": await get_tire_data(),
        "brakes": await get_brake_data(),
        "driver": await get_driver_bio(),
        "weather": await get_weather(),
        "performance": await get_performance_metrics(),
        "controls": {
            "traction": 5,
            "tire_stress": 3,
            "asphalt_grip": 2,
            "braking": 3,
            "asphalt_abrasion": 2,
            "lateral": 1,
            "track_evolution": 3,
            "downforce": 3
        }
    }
    return telemetry

async def data_collection_loop():
    """Background task for continuous data collection from CAN bus and sensors"""
    while True:
        try:
            # Collect data from CAN bus
            can_data = await can_manager.read_all_messages()
            
            # Process sensor data
            sensor_data = await sensor_manager.read_all_sensors()
            
            # Process telemetry through main processor
            processed_data = telemetry_processor.process(can_data, sensor_data)
            
            # Update internal state
            await update_telemetry_state(processed_data)
            
            # Send to all connected WebSocket clients
            await connection_manager.broadcast(processed_data)
            
        except Exception as e:
            logger.error(f"Error in data collection loop: {e}")
        
        await asyncio.sleep(0.01)  # 100 Hz data collection rate

async def update_telemetry_state(data: Dict[str, Any]):
    """Update internal telemetry state that can be queried via API"""
    # Store recent telemetry data for caching
    # In production, this might involve database storage
    pass

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
