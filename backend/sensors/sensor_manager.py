# Sensor Manager for EV Formula 1 Car Biometrics and Environmental Monitoring
import asyncio
import logging
import json
from typing import Dict, List, Optional, Any
from dataclasses import dataclass
from datetime import datetime, timedelta
from enum import Enum
import os

class SensorType(Enum):
    BIOMETRIC = "biometric"
    ENVIRONMENTAL = "environmental"
    PERFORMANCE = "performance"
    TELEMETRY = "telemetry"

@dataclass
class SensorData:
    """Container for sensor reading"""
    sensor_id: str
    sensor_type: SensorType
    timestamp: datetime
    value: float
    unit: str
    status: str = "OK"

class SensorManager:
    """Manages all sensors for EV Formula 1 car monitoring"""
    
    def __init__(self):
        self.logger = logging.getLogger(__name__)
        self.is_initialized = False
        self.sensors = {}
        self.historical_data = {}
        self.sensor_configs = self._load_sensor_configs()
        self.simulation_mode = os.environ.get("SIMULATION_MODE", "random")
        
    def _load_sensor_configs(self) -> Dict[str, Dict]:
        """Load sensor configurations"""
        return {
            # Driver Biometric Sensors
            "heart_rate": {
                "type": SensorType.BIOMETRIC,
                "unit": "bpm",
                "sample_rate": 10,
                "min_value": 45,
                "max_value": 200,
                "realtime": True
            },
            "breathing_rate": {
                "type": SensorType.BIOMETRIC,
                "unit": "brpm",
                "sample_rate": 2,
                "min_value": 5,
                "max_value": 30,
                "realtime": True
            },
            "stress_level": {
                "type": SensorType.BIOMETRIC,
                "unit": "level",
                "sample_rate": 1,
                "min_value": 0,
                "max_value": 100,
                "realtime": True
            },
            "blood_pressure": {
                "type": SensorType.BIOMETRIC,
                "unit": "mmHg",
                "sample_rate": 0.5,
                "min_value": 90,
                "max_value": 200,
                "realtime": False
            },
            "body_temperature": {
                "type": SensorType.BIOMETRIC,
                "unit": "°C",
                "sample_rate": 1,
                "min_value": 35,
                "max_value": 42,
                "realtime": True
            },
            
            # Environmental Sensors
            "air_temperature": {
                "type": SensorType.ENVIRONMENTAL,
                "unit": "°C",
                "sample_rate": 1,
                "min_value": -20,
                "max_value": 60,
                "realtime": True
            },
            "humidity": {
                "type": SensorType.ENVIRONMENTAL,
                "unit": "%",
                "sample_rate": 1,
                "min_value": 0,
                "max_value": 100,
                "realtime": True
            },
            "air_pressure": {
                "type": SensorType.ENVIRONMENTAL,
                "unit": "mb",
                "sample_rate": 1,
                "min_value": 800,
                "max_value": 1200,
                "realtime": True
            },
            "wind_speed": {
                "type": SensorType.ENVIRONMENTAL,
                "unit": "km/h",
                "sample_rate": 2,
                "min_value": 0,
                "max_value": 100,
                "realtime": True
            },
            "cloud_cover": {
                "type": SensorType.ENVIRONMENTAL,
                "unit": "%",
                "sample_rate": 30,
                "min_value": 0,
                "max_value": 100,
                "realtime": False
            },
            
            # Car Performance Sensors
            "motor_temperature": {
                "type": SensorType.PERFORMANCE,
                "unit": "°C",
                "sample_rate": 5,
                "min_value": 20,
                "max_value": 150,
                "realtime": True
            },
            "inverter_temperature": {
                "type": SensorType.PERFORMANCE,
                "unit": "°C",
                "sample_rate": 5,
                "min_value": 20,
                "max_value": 120,
                "realtime": True
            },
            "battery_temperature": {
                "type": SensorType.PERFORMANCE,
                "unit": "°C",
                "sample_rate": 2,
                "min_value": 15,
                "max_value": 50,
                "realtime": True
            },
            "voltage": {
                "type": SensorType.PERFORMANCE,
                "unit": "V",
                "sample_rate": 10,
                "min_value": 400,
                "max_value": 1000,
                "realtime": True
            },
            "current": {
                "type": SensorType.PERFORMANCE,
                "unit": "A",
                "sample_rate": 10,
                "min_value": 0,
                "max_value": 1000,
                "realtime": True
            }
        }
    
    async def initialize(self):
        """Initialize all sensor interfaces"""
        self.logger.info("Initializing sensor manager...")
        
        for sensor_id, config in self.sensor_configs.items():
            self.sensors[sensor_id] = {
                "config": config,
                "last_reading": None,
                "history": [],
                "statistics": self._init_statistics()
            }
            self.historical_data[sensor_id] = []
        
        self.is_initialized = True
        self.logger.info(f"Initialized {len(self.sensors)} sensors")
        
        # Start background data collection
        asyncio.create_task(self._sensor_data_collection_loop())
    
    def _init_statistics(self) -> Dict[str, Any]:
        """Initialize sensor statistics"""
        return {
            "min": None,
            "max": None,
            "avg": None,
            "last_update": None,
            "sample_count": 0
        }
    
    async def _sensor_data_collection_loop(self):
        """Background loop for collecting sensor data"""
        while True:
            try:
                for sensor_id, sensor_info in self.sensors.items():
                    config = sensor_info["config"]
                    
                    # Check if it's time to sample this sensor
                    if await self._should_sample(sensor_id, config):
                        sensor_data = await self._read_sensor(sensor_id, config)
                        
                        if sensor_data:
                            await self._store_sensor_data(sensor_data)
                
                await asyncio.sleep(0.1)  # Check every 100ms
                
            except Exception as e:
                self.logger.error(f"Error in sensor collection loop: {e}")
                await asyncio.sleep(1)
    
    async def _should_sample(self, sensor_id: str, config: Dict) -> bool:
        """Determine if it's time to sample this sensor"""
        sensor_info = self.sensors[sensor_id]
        last_reading = sensor_info["last_reading"]
        
        # Calculate next sample time based on sample rate
        sample_interval = 1.0 / config["sample_rate"]
        
        if not last_reading:
            return True
            
        if last_reading.timestamp.replace(tzinfo=None) + timedelta(seconds=sample_interval) <= datetime.now().replace(tzinfo=None):
            return True
        
        return False
    
    async def _read_sensor(self, sensor_id: str, config: Dict) -> Optional[SensorData]:
        """Read sensor value with simulation/real hardware interface"""
        try:
            # In a real implementation, this would interface with actual hardware
            # For EV F1, might use I2C/SPI protocols, CAN bus, or wireless sensors
            if self.simulation_mode == "race":
                value = await self._race_simulation_reading(sensor_id, config)
            else:
                value = await self._simulate_sensor_reading(sensor_id, config)
            
            if value is not None:
                sensor_data = SensorData(
                    sensor_id=sensor_id,
                    sensor_type=config["type"],
                    timestamp=datetime.now(),
                    value=value,
                    unit=config["unit"],
                    status="OK"
                )
                
                return sensor_data
            
        except Exception as e:
            self.logger.error(f"Error reading sensor {sensor_id}: {e}")
            
        return None
    
    async def _race_simulation_reading(self, sensor_id: str, config: Dict) -> float:
        """Simulate realistic sensor readings for a race scenario."""
        import random
        import math

        base_time = datetime.now().timestamp()
        lap_duration = 90
        lap_progress = (base_time % lap_duration) / lap_duration

        if sensor_id == "heart_rate":
            # Heart rate increases with speed (simulated)
            speed_factor = 150 + 150 * math.sin(lap_progress * 2 * math.pi - math.pi/2)
            base_hr = 70 + (speed_factor / 300) * 80 # Range 70-150
            return base_hr + random.uniform(-5, 5)
        elif sensor_id == "stress_level":
            # Stress increases during overtakes or high speed
            stress_points = [0.25, 0.75] # Points in lap for high stress
            base_stress = 40
            for point in stress_points:
                if point - 0.1 < lap_progress < point + 0.1:
                    base_stress = 80
            return base_stress + random.uniform(-10, 10)
        elif "temperature" in sensor_id:
            # Temperatures rise during the lap
            base_temp = config["min_value"] + (config["max_value"] - config["min_value"]) * 0.2
            return base_temp + 20 * math.sin(lap_progress * math.pi)
        
        # Fallback to random simulation for other sensors
        return await self._simulate_sensor_reading(sensor_id, config)

    async def _simulate_sensor_reading(self, sensor_id: str, config: Dict) -> float:
        """Simulate sensor readings for development/demo"""
        import random
        import math
        
        # Custom logic for each sensor type
        base_time = datetime.now().timestamp()
        
        if sensor_id == "heart_rate":
            # Simulate realistic heart rate patterns
            base_hr = 60 + math.sin(base_time * 0.5) * 20
            return base_hr + random.uniform(-5, 5)
            
        elif sensor_id == "breathing_rate":
            # Breathing rate correlated with heart rate
            hr_factor = self.sensors.get("heart_rate", {}).get("last_reading", {}).value or 60
            base_br = 12 + (hr_factor - 60) / 20
            return base_br + random.uniform(-1, 1)
            
        elif sensor_id == "stress_level":
            # Stress level based on performance metrics
            max_stress = 80
            avg_stress = 50 + random.uniform(-10, 10)
            return max(0, min(max_stress, avg_stress))
            
        elif sensor_id == "body_temperature":
            # Normal body temperature with slight variations
            return 36.5 + random.uniform(-0.5, 0.5)
            
        elif sensor_id == "air_temperature":
            # Weather temperature
            return 23.4 + random.uniform(-2, 2)
            
        elif sensor_id == "humidity":
            # Humidity percentage
            return 75 + random.uniform(-10, 10)
            
        elif sensor_id == "air_pressure":
            # Barometric pressure
            return 1013 + random.uniform(-20, 20)
            
        elif sensor_id == "wind_speed":
            # Wind speed
            return 7.0 + random.uniform(-2, 2)
            
        elif sensor_id == "cloud_cover":
            # Cloud cover percentage
            return 13 + random.uniform(-5, 5)
            
        else:
            # For performance sensors, simulate motor/battery temperature
            if "temperature" in sensor_id:
                base_temp = 40 + (base_time % 100) * 0.5
                return base_temp + random.uniform(-5, 5)
            else:
                return config["min_value"] + random.random() * (config["max_value"] - config["min_value"])
    
    async def _store_sensor_data(self, sensor_data: SensorData):
        """Store sensor data to history and update statistics"""
        sensor_id = sensor_data.sensor_id
        
        # Update sensor info
        self.sensors[sensor_id]["last_reading"] = sensor_data
        
        # Add to history
        self.historical_data[sensor_id].append({
            "timestamp": sensor_data.timestamp.isoformat(),
            "value": sensor_data.value,
            "unit": sensor_data.unit
        })
        
        # Keep only recent data (last 1000 readings)
        if len(self.historical_data[sensor_id]) > 1000:
            self.historical_data[sensor_id].pop(0)
        
        # Update statistics
        self._update_sensor_statistics(sensor_id, sensor_data)
    
    def _update_sensor_statistics(self, sensor_id: str, sensor_data: SensorData):
        """Update statistics for sensor readings"""
        stats = self.sensors[sensor_id]["statistics"]
        current_value = sensor_data.value
        
        if stats["min"] is None or current_value < stats["min"]:
            stats["min"] = current_value
        if stats["max"] is None or current_value > stats["max"]:
            stats["max"] = current_value
        
        # Calculate rolling average
        history = self.historical_data[sensor_id][-100:]  # Last 100 readings
        if history:
            stats["avg"] = sum(reading["value"] for reading in history) / len(history)
        
        stats["last_update"] = sensor_data.timestamp.isoformat()
        stats["sample_count"] += 1
    
    async def read_all_sensors(self) -> Dict[str, Any]:
        """Get all sensor reading data"""
        sensor_readings = {}
        
        for sensor_id, sensor_info in self.sensors.items():
            config = sensor_info["config"]
            last_reading = sensor_info["last_reading"]
            
            sensor_data = {
                "id": sensor_id,
                "type": config["type"].value,
                "unit": config["unit"],
                "realtime": config["realtime"],
                "statistics": sensor_info["statistics"].copy()
            }
            
            if last_reading:
                sensor_data.update({
                    "value": last_reading.value,
                    "timestamp": last_reading.timestamp.isoformat(),
                    "status": last_reading.status
                })
            else:
                sensor_data.update({
                    "value": None,
                    "timestamp": None,
                    "status": "NO_DATA"
                })
            
            sensor_readings[sensor_id] = sensor_data
        
        return sensor_readings
    
    async def get_sensor_history(self, sensor_id: str, seconds: int = 60) -> List[Dict]:
        """Get historical data for a specific sensor"""
        if sensor_id not in self.historical_data:
            return []
        
        history = self.historical_data[sensor_id]
        cutoff_time = datetime.now() - timedelta(seconds=seconds)
        
        filtered_history = [
            entry for entry in history
            if datetime.fromisoformat(entry["timestamp"].replace("Z", "+00:00")) >= cutoff_time
        ]
        
        return filtered_history
    
    async def get_realtime_sensors(self) -> Dict[str, Any]:
        """Get only realtime sensor data"""
        realtime_data = {}
        
        for sensor_id, sensor_info in self.sensors.items():
            if sensor_info["config"]["realtime"]:
                last_reading = sensor_info["last_reading"]
                if last_reading:
                    realtime_data[sensor_id] = {
                        "value": last_reading.value,
                        "unit": last_reading.unit,
                        "timestamp": last_reading.timestamp.isoformat()
                    }
        
        return realtime_data
    
    async def stop(self):
        """Stop sensor manager and cleanup resources"""
        self.is_initialized = False
        self.logger.info("Sensor manager stopped")
    
    def get_sensor_info(self) -> Dict[str, Any]:
        """Get configuration and status for all sensors"""
        info = {}
        
        for sensor_id, sensor_info in self.sensors.items():
            config = sensor_info["config"]
            info[sensor_id] = {
                "type": config["type"].value,
                "unit": config["unit"],
                "sample_rate": config["sample_rate"],
                "min_value": config["min_value"],
                "max_value": config["max_value"],
                "realtime": config["realtime"],
                "statistics": sensor_info["statistics"]
            }
        
        return info
