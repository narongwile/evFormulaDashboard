# WebSocket Connection Manager for Real-time Dashboard Updates
import asyncio
import json
import logging
from typing import List, Dict, Any
from fastapi import WebSocket
from datetime import datetime

class ConnectionManager:
    """Manages WebSocket connections for real-time dashboard updates"""
    
    def __init__(self):
        self.logger = logging.getLogger(__name__)
        self.active_connections: List[WebSocket] = []
        self.connection_info: Dict[str, Dict[str, Any]] = {}
        
    async def connect(self, websocket: WebSocket):
        """Accept and register new WebSocket connection"""
        try:
            await websocket.accept()
            self.active_connections.append(websocket)
            
            connection_id = f"conn_{len(self.active_connections)}_{datetime.now().timestamp()}"
            self.connection_info[connection_id] = {
                "websocket": websocket,
                "timestamp": datetime.now(),
                "last_ping": datetime.now()
            }
            
            self.logger.info(f"New connection established. Total connections: {len(self.active_connections)}")
            return connection_id
            
        except Exception as e:
            self.logger.error(f"Error establishing WebSocket connection: {e}")
            raise
    
    def disconnect(self, websocket: WebSocket):
        """Remove connection from active connections"""
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)
            
            # Find and remove connection info
            for conn_id, info in list(self.connection_info.items()):
                if info["websocket"] == websocket:
                    del self.connection_info[conn_id]
                    break
            
            self.logger.info(f"Connection removed. Total connections: {len(self.active_connections)}")
    
    async def send_personal_message(self, message: str, websocket: WebSocket):
        """Send message to specific WebSocket connection"""
        try:
            await websocket.send_text(message)
        except Exception as e:
            self.logger.error(f"Error sending personal message: {e}")
            self.disconnect(websocket)
    
    async def broadcast(self, message: Dict[str, Any]):
        """Broadcast data to all active connections"""
        if not self.active_connections:
            return
        
        message_json = json.dumps(message, default=str)
        
        # Track which connections to remove
        connections_to_remove = []
        
        for websocket in self.active_connections:
            try:
                await websocket.send_text(message_json)
            except Exception as e:
                self.logger.warning(f"Failed to send to connection, will remove: {e}")
                connections_to_remove.append(websocket)
        
        # Clean up failed connections
        for websocket in connections_to_remove:
            self.disconnect(websocket)
    
    async def broadcast_selective(self, message: Dict[str, Any], connection_ids: List[str]):
        """Broadcast to specific connections only"""
        if not connection_ids:
            return
            
        message_json = json.dumps(message, default=str)
        
        for conn_id in connection_ids:
            if conn_id in self.connection_info:
                websocket = self.connection_info[conn_id]["websocket"]
                try:
                    await websocket.send_text(message_json)
                except Exception as e:
                    self.logger.error(f"Error sending to connection {conn_id}: {e}")
                    # Don't immediately remove on error, connection might recover
    
    async def cleanup_inactive_connections(self, timeout_minutes: int = 30):
        """Remove inactive connections that haven't been pinged"""
        current_time = datetime.now()
        connections_to_remove = []
        
        for conn_id, info in self.connection_info.items():
            time_since_ping = (current_time - info["last_ping"]).total_seconds() / 60
            
            if time_since_ping > timeout_minutes:
                connections_to_remove.append(conn_id)
        
        for conn_id in connections_to_remove:
            websocket = self.connection_info[conn_id]["websocket"]
            self.disconnect(websocket)
            self.logger.info(f"Removed inactive connection: {conn_id}")
    
    def get_connection_stats(self) -> Dict[str, Any]:
        """Get connection statistics"""
        return {
            "total_connections": len(self.active_connections),
            "active_connections": [str(conn) for conn in self.active_connections],
            "timestamp": datetime.now().isoformat()
        }
