# Telemetry Processing Engine for EV Formula 1 Car
import json
import logging
from typing import Dict, List, Optional, Any, Tuple
from datetime import datetime, timedelta
from dataclasses import dataclass
from enum import Enum

class TelemetryStatus(Enum):
    """Status indicators for telemetry data"""
    OK = "OK"
    WARNING = "WARNING"
    CRITICAL = "CRITICAL"
    NO_DATA = "NO_DATA"

@dataclass
class TelemetryAlert:
    """Container for telemetry alerts and warnings"""
    timestamp: datetime
    severity: TelemetryStatus
    component: str
    alert_type: str
    message: str
    value: Optional[float] = None
    threshold: Optional[float] = None

class TelemetryProcessor:
    """Processes and validates telemetry data for EV Formula 1 car"""
    
    def __init__(self):
        self.logger = logging.getLogger(__name__)
        
        # Thresholds for monitoring critical systems
        self.thresholds = {
            "battery_temp": {"warning": 45, "critical": 55},
            "motor_temp": {"warning": 80, "critical": 100},
            "tire_temp": {"warning": 110, "critical": 130},
            "brake_temp": {"warning": 700, "critical": 800},
            "voltage": {"warning_low": 700, "warning_high": 900, "critical": 600},
            "speed": {"warning": 300, "critical": 350},
            "heart_rate": {"warning_low": 45, "warning_high": 180, "critical": 40},
            "stress_level": {"warning": 70, "critical": 85}
        }
        
        # Reference data for calculations
        self.reference_lap_time = None
        self.track_length = 5.787  # Hockenheim ring length in km
        self.lap_data = []
        self.alerts_history = []
        
    def process(self, can_data: List[Dict[str, Any]], sensor_data: Dict[str, Any]) -> Dict[str, Any]:
        """Main processing function that combines and validates all data"""
        try:
            # Combine and merge all telemetry sources
            combined_data = self._merge_data_sources(can_data, sensor_data)
            
            # Process and validate data
            processed_telemetry = self._process_telemetry_data(combined_data)
            
            # Generate alerts and warnings
            alerts = self._generate_alerts(processed_telemetry)
            
            # Calculate derivatives and performance metrics
            derivs = self._calculate_derivatives(processed_telemetry)
            
            # Compile final telemetry package
            final_telemetry = {
                "timestamp": datetime.now().isoformat(),
                "data": processed_telemetry,
                "alerts": alerts,
                "derivatives": derivs,
                "system_status": self._determine_system_status(alerts),
                "performance_metrics": self._calculate_performance_metrics(processed_telemetry)
            }
            
            return final_telemetry
            
        except Exception as e:
            self.logger.error(f"Error processing telemetry: {e}")
            return {"error": str(e), "timestamp": datetime.now().isoformat()}
    
    def _merge_data_sources(self, can_data: List[Dict], sensor_data: Dict) -> Dict[str, Any]:
        """Merge CAN bus and sensor data into unified structure"""
        merged = {}
        
        # Process CAN data
        for can_message in can_data:
            if isinstance(can_message, dict) and "name" in can_message:
                merged[can_message["name"]] = {
                    "value": can_message["value"],
                    "timestamp": can_message.get("timestamp"),
                    "source": "CAN"
                }
        
        # Process sensor data
        if isinstance(sensor_data, dict):
            for sensor_id, sensor_info in sensor_data.items():
                if isinstance(sensor_info, dict) and "value" in sensor_info:
                    merged[sensor_id] = {
                        "value": sensor_info["value"],
                        "timestamp": sensor_info.get("timestamp"),
                        "source": "SENSOR"
                    }
        
        return merged
    
    def _process_telemetry_data(self, combined_data: Dict[str, Any]) -> Dict[str, Any]:
        """Process and validate telemetry data"""
        processed = {}
        
        # Group by systems
        systems = {
            "tires": {},
            "brakes": {},
            "motor": {},
            "battery": {},
            "driving": {},
            "biometrics": {},
            "environmental": {}
        }
        
        for data_key, data_info in combined_data.items():
            value = data_info.get("value")
            
            if value is None:
                continue
            
            # Group tire data
            if "tire" in data_key.lower():
                position = data_key.split("_")[-1]  # fl, fr, rl, rr
                param = data_key.split("_")[0].split("_")[0]  # tire fl pressure/unit -> pressure
                if "tires" not in processed:
                    processed["tires"] = {}
                if position not in processed["tires"]:
                    processed["tires"][position] = {}
                processed["tires"][position][param] = value
            
            # Group brake data
            elif "brake" in data_key.lower():
                position = data_key.split("_")[-1] if len(data_key.split("_")) > 2 else "unknown"
                if "brakes" not in processed:
                    processed["brakes"] = {}
                processed["brakes"][position] = value
            
            # Motor data
            elif any(keyword in data_key.lower() for keyword in ["motor", "rpm", "torque"]):
                processed["motor"][data_key] = value
            
            # Battery data
            elif any(keyword in data_key.lower() for keyword in ["battery", "voltage", "current"]):
                processed["battery"][data_key] = value
            
            # Driving dynamics
            elif any(keyword in data_key.lower() for keyword in ["speed", "wheel", "throttle", "brake", "steering"]):
                processed["driving"][data_key] = value
            
            # Biometric data
            elif any(keyword in data_key.lower() for keyword in ["heart", "breathing", "stress", "blood"]):
                processed["biometrics"][data_key] = value
            
            # Environmental data
            elif any(keyword in data_key.lower() for keyword in ["air", "humidity", "pressure", "wind", "cloud"]):
                processed["environmental"][data_key] = value
        
        return processed
    
    def _generate_alerts(self, telemetry_data: Dict[str, Any]) -> List[TelemetryAlert]:
        """Generate system alerts based on thresholds and status"""
        alerts = []
        current_time = datetime.now()
        
        for system, data in telemetry_data.items():
            if not isinstance(data, dict):
                continue
                
            for param, value in data.items():
                # Define a dynamic key for checking thresholds
                threshold_key = self._map_to_threshold_key(param, system)
                
                if threshold_key in self.thresholds:
                    threshold = self.thresholds[threshold_key]
                    
                    # Check for critical and warning conditions
                    severity, status = self._check_thresholds(value, threshold, threshold_key)
                    
                    if status != TelemetryStatus.OK:
                        alert = TelemetryAlert(
                            timestamp=current_time,
                            severity=severity,
                            component=system,
                            alert_type=threshold_key,
                            message=self._generate_alert_message(threshold_key, value, threshold),
                            value=value,
                            threshold=threshold.get("critical")
                        )
                        alerts.append(alert)
        
        # Limit alerts history
        self.alerts_history.extend(alerts)
        if len(self.alerts_history) > 1000:
            self.alerts_history = self.alerts_history[-1000:]
        
        return alerts[-10:]  # Return last 10 alerts
    
    def _map_to_threshold_key(self, param: str, system: str) -> str:
        """Map parameter names to threshold keys"""
        param_lower = param.lower()
        
        if "temp" in param_lower:
            if "tire" in system.lower():
                return "tire_temp"
            elif "brake" in system.lower():
                return "brake_temp"
            elif "battery" in system.lower():
                return "battery_temp"
            elif "motor" in system.lower():
                return "motor_temp"
        
        return param
    
    def _check_thresholds(self, value: float, threshold: Dict[str, float], key: str) -> Tuple[TelemetryStatus, TelemetryStatus]:
        """Check if value exceeds warning or critical thresholds"""
        if not isinstance(value, (int, float)):
            return TelemetryStatus.OK, TelemetryStatus.NO_DATA
        
        # Specific checks for different parameter types
        if key == "voltage" and threshold.get("critical", threshold.get("warning_low", 0)) > value:
            return TelemetryStatus.CRITICAL, TelemetryStatus.CRITICAL
        elif key == "heart_rate" and (threshold.get("critical", threshold.get("warning_high", 0)) < value or threshold.get("warning_low", 0) < value):
            if value < threshold.get("critical", threshold.get("warning_low", 1)):
                return TelemetryStatus.CRITICAL, TelemetryStatus.CRITICAL
            elif value > threshold.get("warning_high", 0) or value < threshold.get("warning_low", 0):
                return TelemetryStatus.WARNING, TelemetryStatus.WARNING
        
        # Standard critical/warning checks
        critical_threshold = threshold.get("critical")
        warning_threshold = threshold.get("warning")
        
        if critical_threshold and value >= critical_threshold:
            return TelemetryStatus.CRITICAL, TelemetryStatus.CRITICAL
        elif warning_threshold and value >= warning_threshold:
            return TelemetryStatus.WARNING, TelemetryStatus.WARNING
        
        return TelemetryStatus.OK, TelemetryStatus.OK
    
    def _generate_alert_message(self, key: str, value: float, threshold: Dict[str, float]) -> str:
        """Generate human readable alert message"""
        critical = threshold.get("critical")
        warning = threshold.get("warning")
        
        if critical and value >= critical:
            return f"CRITICAL: {key} is {value:.1f}, exceeding critical threshold of {critical:.1f}"
        elif warning and value >= warning:
            return f"WARNING: {key} is {value:.1f}, approaching critical threshold of {critical:.1f}" if critical else f"WARNING: {key} is {value:.1f}"
        else:
            return f"ALERT: {key} is {value:.1f}"
    
    def _calculate_derivatives(self, telemetry_data: Dict[str, Any]) -> Dict[str, Any]:
        """Calculate rate of change for critical metrics (first derivative)"""
        derivatives = {}
        
        # Calculate change rates
        for system, data in telemetry_data.items():
            if not isinstance(data, dict):
                continue
                
            if system not in derivatives:
                derivatives[system] = {}
                
            for param, value in data.items():
                if isinstance(value, (int, float)):
                    # Simplified calculation for one time-step
                    # In production, would use historical data
                    derivatives[system][f"{param}_rate"] = 0  # Placeholder for change rate
        
        return derivatives
    
    def _determine_system_status(self, alerts: List[TelemetryAlert]) -> str:
        """Determine overall system status from alerts"""
        if not alerts:
            return "NORMAL"
        
        severity_counts = {}
        for alert in alerts:
            severity = alert.severity.value
            severity_counts[severity] = severity_counts.get(severity, 0) + 1
        
        # Return worst status found
        if severity_counts.get("CRITICAL", 0) > 0:
            return "CRITICAL"
        elif severity_counts.get("WARNING", 0) > 0:
            return "WARNING"
        
        return "NORMAL"
    
    def _calculate_performance_metrics(self, telemetry_data: Dict[str, Any]) -> Dict[str, Any]:
        """Calculate real-time performance metrics"""
        metrics = {}
        
        # Parse power calculations
        if "motor" in telemetry_data:
            motor_data = telemetry_data["motor"]
            
            # Calculate instantaneous power (if precise torque/RPM available)
            if all(param in motor_data for param in ["motor_rpm", "torque"]):
                rpm = motor_data["motor_rpm"]
                torque = motor_data.get("torque", 1)
                docs_power = (rpm * torque) / 5252  # HP (mechanical)
                metrics["instantaneous_power_kw"] = docs_power * 0.746
        
        # Calculate speed metrics
        if "driving" in telemetry_data and "speed" in telemetry_data["driving"]:
            speed = telemetry_data["driving"]["speed"]
            metrics["max_speed_kph"] = speed
            metrics["max_speed_mph"] = speed * 0.621
    
        # Estimate efficiency
        if "battery" in telemetry_data and all(param in telemetry_data["battery"] for param in ["voltage", "current"]):
            voltage = telemetry_data["battery"].get("voltage", 0)
            current = telemetry_data["battery"].get("current", 0)
            metrics["efficiency_percent"] = min(100, max(0, 95 + (voltage/100 - 8.5) * 10))
        
        return metrics
