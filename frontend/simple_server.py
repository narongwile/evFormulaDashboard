#!/usr/bin/env python3
"""
Simple HTTP server to serve the EV F1 Dashboard frontend.
Run with: python3 simple_server.py
"""
import http.server
import socketserver
import os
import json
from datetime import datetime

class CustomHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

    def do_GET(self):
        if self.path == '/api/telemetry':
            # Mock telemetry data
            data = {
                "timestamp": datetime.now().isoformat(),
                "car_status": {
                    "speed": {"kph": 287, "mph": 178},
                    "rpm": 8200,
                    "position": "P1",
                    "lap": 16,
                    "total_laps": 67
                },
                "tires": {
                    "front_left": {"temp": 104, "pressure": 1.2, "status": "good"},
                    "front_right": {"temp": 105, "pressure": 1.1, "status": "good"},
                    "rear_left": {"temp": 113, "pressure": 1.2, "status": "warning"},
                    "rear_right": {"temp": 115, "pressure": 1.3, "status": "warning"}
                },
                "brakes": {
                    "front_left": {"temp": 650},
                    "front_right": {"temp": 500},
                    "rear_left": {"temp": 765},
                    "rear_right": {"temp": 725}
                },
                "driver": {
                    "name": "L. Hamilton",
                    "number": 44,
                    "heart_rate": {"current": 65, "min": 48, "max": 130},
                    "breathing": {"current": 12, "min": 8, "max": 14},
                    "stress": {"current": 51, "min": 45, "max": 58}
                },
                "weather": {
                    "temperature": 23.4,
                    "humidity": 75,
                    "pressure": 650,
                    "wind_speed": 7.0,
                    "cloud_cover": 13
                },
                "performance": {
                    "rpm": {"current": 8200, "max": 12000, "redline": 11000},
                    "engine_temp": {"current": 90, "max": 140},
                    "fuel": {"current": 60, "max": 100},
                    "voltage": {"current": 816, "max": 1000},
                    "power": {"current": 650, "max": 900}
                }
            }
            
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps(data).encode())
            return
            
        super().do_GET()

if __name__ == "__main__":
    PORT = 3000
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    print(f"Starting EV F1 Dashboard frontend on http://localhost:{PORT}")
    print("""
🚗 EV F1 Dashboard Features:
    • Real-time speed & RPM monitoring  
    • Tire & brake temperature tracking
    • Driver biosensor metrics
    • Performance gauges
    • Race telemetry
    • Weather monitoring
    """)
    
    httpd = socketserver.TCPServer(("", PORT), CustomHandler)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down dashboard server...")
        httpd.shutdown()
