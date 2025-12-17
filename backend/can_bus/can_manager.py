# CAN Bus Interface Manager for EV F1 Car
import asyncio
import logging
from typing import Dict, List, Optional, Any
from dataclasses import dataclass
from datetime import datetime
import os

try:
    import can
except ImportError:
    can = None
    logging.warning("python-can not installed, using mock implementation")

@dataclass
class CANMessage:
    """CAN message representation"""
    timestamp: datetime
    bus: str
    arbitration_id: int
    data: bytes
    dlc: int
    
class CANManager:
    """Manages CAN bus communication for EV Formula 1 car"""
    
    def __init__(self, interface: str = "socketcan", channel: str = "can0"):
        self.interface = interface
        self.channel = channel
        self.is_initialized = False
        self.listener_task = None
        self.stack = []
        self._bus_instance = None
        self.logger = logging.getLogger(__name__)
        self.simulation_mode = os.environ.get("SIMULATION_MODE", "random") # "race" or "random"
        
        # CAN messages mapping for EV F1 car
        self.message_mapping = {
            # Power and battery management
            0x110: {"name": "battery_voltage", "type": "float", "factor": 0.1},
            0x111: {"name": "battery_current", "type": "float", "factor": 0.1},
            0x112: {"name": "battery_soc", "type": "float", "factor": 1},
            0x113: {"name": "battery_temp", "type": "float", "factor": 1},
            
            # Motor control 
            0x200: {"name": "motor_rpm", "type": "int", "factor": 1},
            0x201: {"name": "motor_torque", "type": "float", "factor": 0.1},
            0x202: {"name": "motor_temp", "type": "float", "factor": 1},
            0x203: {"name": "inverter_temp", "type": "float", "factor": 1},
            
            # Tire pressure monitoring (TPMS)
            0x300: {"name": "tire_fl_pressure", "type": "float", "factor": 0.01},
            0x301: {"name": "tire_fr_pressure", "type": "float", "factor": 0.01},
            0x302: {"name": "tire_rl_pressure", "type": "float", "factor": 0.01},
            0x303: {"name": "tire_rr_pressure", "type": "float", "factor": 0.01},
            
            # Tire temperature
            0x310: {"name": "tire_fl_temp", "type": "float", "factor": 0.1},
            0x311: {"name": "tire_fr_temp", "type": "float", "factor": 0.1},
            0x312: {"name": "tire_rl_temp", "type": "float", "factor": 0.1},
            0x313: {"name": "tire_rr_temp", "type": "float", "factor": 0.1},
            
            # Brake temperature
            0x320: {"name": "brake_fl_temp", "type": "float", "factor": 1},
            0x321: {"name": "brake_fr_temp", "type": "float", "factor": 1},
            0x322: {"name": "brake_rl_temp", "type": "float", "factor": 1},
            0x323: {"name": "brake_rr_temp", "type": "float", "factor": 1},
            
            # Vehicle dynamics
            0x400: {"name": "wheel_speed_fl", "type": "float", "factor": 0.01},
            0x401: {"name": "wheel_speed_fr", "type": "float", "factor": 0.01},
            0x402: {"name": "wheel_speed_rl", "type": "float", "factor": 0.01},
            0x403: {"name": "wheel_speed_rr", "type": "float", "factor": 0.01},
            0x404: {"name": "speed", "type": "float", "factor": 0.1},
            
            # Driver inputs
            0x500: {"name": "throttle", "type": "float", "factor": 0.1},
            0x501: {"name": "brake", "type": "float", "factor": 0.1},
            0x502: {"name": "steering", "type": "float", "factor": 0.1},
            # Gimbal for steering
            0x505: {"name": "heatmap", "type": "int", "factor": 1},
        }
        
    async def initialize(self):
        """Initialize CAN bus interface"""
        self.logger.info(f"Initializing CAN bus interface: {self.interface}, channel: {self.channel}")
        
        # Force simulation mode if env var is set
        if self.simulation_mode in ["race", "random"]:
            self.logger.info(f"Forcing simulation mode: {self.simulation_mode}")
            return await self._initialize_mock()

        if can is None:
            self.logger.warning("python-can not installed, using mock mode")
            return await self._initialize_mock()
            
        try:
            self._bus_instance = can.interface.Bus(
                bustype=self.interface,
                channel=self.channel
            )
            self.is_initialized = True
            self.logger.info("CAN bus initialized successfully")
            
            # Start listening for messages
            self.listener_task = asyncio.create_task(self._listener_loop())
            
        except Exception as e:
            self.logger.error(f"Failed to initialize CAN bus: {e}")
            return await self._initialize_mock()
    
    async def _initialize_mock(self):
        """Initialize mock CAN interface for development/testing"""
        self.logger.info("Starting mock CAN interface")
        self.is_initialized = True
        
        # Generate mock data
        if self.simulation_mode == "race":
            self.logger.info("Starting race simulation for CAN...")
            self.listener_task = asyncio.create_task(self._race_simulation_loop())
        else:
            self.listener_task = asyncio.create_task(self._mock_listener_loop())
    
    async def _listener_loop(self):
        """Main CAN message listener loop"""
        if self._bus_instance is None:
            await self._mock_listener_loop()
            return
            
        try:
            async for message in self._bus_instance:
                await self._process_message(message)
        except Exception as e:
            self.logger.error(f"Error in CAN listener loop: {e}")
    
    async def _mock_listener_loop(self):
        """Mock listener loop for development"""
        import random
        import time
        
        while True:
            try:
                # Generate mock CAN data
                for msg_id, mapping in self.message_mapping.items():
                    mock_data = self._generate_mock_data(mapping)
                    
                    message = await self._process_mock_message(msg_id, mock_data, mapping)
                    await self._process_message(message)
                
                await asyncio.sleep(0.01)  # 100 Hz update rate
                
            except Exception as e:
                self.logger.error(f"Error in mock CAN listener loop: {e}")
                await asyncio.sleep(0.1)

    async def _race_simulation_loop(self):
        """Generates realistic CAN data for a simulated race scenario."""
        import random
        import math

        lap_duration = 90  # 90 seconds per lap
        total_laps = 10
        start_time = datetime.now().timestamp()

        while True:
            try:
                elapsed_time = (datetime.now().timestamp() - start_time)
                lap_progress = (elapsed_time % lap_duration) / lap_duration  # 0.0 to 1.0

                # Simulate key race parameters based on lap progress
                speed = 150 + 150 * math.sin(lap_progress * 2 * math.pi - math.pi/2) # Sin wave for acceleration/deceleration
                rpm = 4000 + 7000 * (speed / 300)
                throttle = 50 + 50 * math.sin(lap_progress * 2 * math.pi - math.pi/2)
                brake = 50 - 50 * math.sin(lap_progress * 2 * math.pi - math.pi/2)

                for msg_id, mapping in self.message_mapping.items():
                    value = None
                    if mapping["name"] == "speed":
                        value = speed + random.uniform(-5, 5)
                    elif mapping["name"] == "motor_rpm":
                        value = rpm + random.uniform(-200, 200)
                    elif mapping["name"] == "throttle":
                        value = throttle + random.uniform(-5, 5)
                    elif mapping["name"] == "brake":
                        value = brake + random.uniform(-5, 5)
                    elif "temp" in mapping["name"]:
                        base_temp = 80 if "motor" in mapping["name"] else 400
                        value = base_temp + 20 * math.sin(lap_progress * math.pi) # Temp peaks mid-lap
                    elif "pressure" in mapping["name"]:
                        value = 1.2 + 0.2 * math.sin(lap_progress * math.pi)
                    
                    if value is not None:
                        mock_data = self._value_to_bytes(value, mapping)
                        message = await self._process_mock_message(msg_id, mock_data, mapping)
                        await self._process_message(message)

                await asyncio.sleep(0.01)

            except Exception as e:
                self.logger.error(f"Error in race simulation loop: {e}")
                await asyncio.sleep(1)

    def _value_to_bytes(self, value: float, mapping: Dict) -> bytes:
        """Converts a float value to bytes based on CAN mapping."""
        import struct
        scaled_value = int(value / mapping["factor"])
        
        if mapping["type"] == "int":
            data = scaled_value.to_bytes(4, "little")
        else:
            scaled_float = float(scaled_value)
            data = struct.pack("<f", scaled_float)
            
        return data.ljust(8, b'\x00')
    
    async def _process_mock_message(self, msg_id: int, data: bytes, mapping: Dict) -> Any:
        """Create mock CAN message"""
        from datetime import datetime
        
        class MockMessage:
            def __init__(self, arbitration_id, data):
                self.timestamp = datetime.now()
                self.arbitration_id = arbitration_id
                self.data = data
                self.dlc = len(data)
        
        return MockMessage(msg_id, data)
    
    async def _process_message(self, message):
        """Process incoming CAN message"""
        try:
            # Convert RIPMAC message to FlexRay for future architecture
            # For now, map directly to telemetry
            
            if hasattr(message, 'arbitration_id') and message.arbitration_id in self.message_mapping:
                mapping = self.message_mapping[message.arbitration_id]
                
                # Decode message based on mapping
                decoded_data = self._decode_message(message.data, mapping)
                
                # Store message with timestamp
                can_msg = CANMessage(
                    timestamp=message.timestamp if hasattr(message, 'timestamp') else datetime.now(),
                    bus="can0",
                    arbitration_id=message.arbitration_id,
                    data=message.data,
                    dlc=message.dlc if hasattr(message, 'dlc') else len(message.data)
                )
                
                self.stack.append(can_msg)
                
                # Keep only recent messages
                if len(self.stack) > 1000:
                    self.stack.pop(0)
                    
        except Exception as e:
            self.logger.error(f"Error processing CAN message: {e}")
    
    def _decode_message(self, data: bytes, mapping: Dict[str, Any]) -> float:
        """Decode CAN message based on mapping configuration"""
        import struct
        
        try:
            if mapping["type"] == "int":
                # Decode as 4-byte integer
                value = int.from_bytes(data[:4], "little")
                return value * mapping["factor"]
            else:
                # Decode as float
                value = struct.unpack("<f", data[:4])[0]
                return value * mapping["factor"]
        except Exception:
            return 0.0
    
    async def read_all_messages(self) -> List[Dict[str, Any]]:
        """Read all pending messages and return decoded data"""
        messages = []
        
        # Process messages in stack
        for msg in self.stack[-10:]:  # Last 10 messages
            if msg.arbitration_id in self.message_mapping:
                mapping = self.message_mapping[msg.arbitration_id]
                decoded_value = self._decode_message(msg.data, mapping)
                
                messages.append({
                    "timestamp": msg.timestamp.isoformat(),
                    "id": f"0x{msg.arbitration_id:03X}",
                    "name": mapping["name"],
                    "value": decoded_value
                })
        
        return messages
    
    async def stop(self):
        """Stop CAN bus interface and cleanup resources"""
        if self.listener_task:
            self.listener_task.cancel()
            try:
                await self.listener_task
            except asyncio.CancelledError:
                pass
                
        if self._bus_instance and hasattr(self._bus_instance, 'shutdown'):
            self._bus_instance.shutdown()
        
        self.is_initialized = False
        self.logger.info("CAN bus manager stopped")
    
    def get_message_stats(self) -> Dict[str, Any]:
        """Get CAN bus statistics"""
        return {
            "total_messages": len(self.stack),
            "message_rates": self._calculate_message_rates(),
            "initialized": self.is_initialized
        }
    
    def _calculate_message_rates(self) -> Dict[str, float]:
        """Calculate per-message-type rates in Hz"""
        rates = {}
        
        # Group messages by type
        message_counts = {}
        current_time = datetime.now()
        
        for msg in self.stack[-100:]:  # Last 100 messages
            time_diff = (current_time - msg.timestamp).total_seconds()
            if time_diff <= 1.0:  # Messages within last second
                msg_name = self.message_mapping[msg.arbitration_id]["name"]
                message_counts[msg_name] = message_counts.get(msg_name, 0) + 1
                rates[msg_name] = float(message_counts[msg_name])
        
        return rates
