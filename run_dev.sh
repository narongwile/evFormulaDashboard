#!/bin/bash
# Development startup script for EV F1 Dashboard

echo "Starting EV F1 Dashboard Development Environment..."

# Check if Python is available
if ! command -v python3 &> /dev/null
then
    echo "Error: Python 3 is not installed. Please install Python 3 first."
    exit 1
fi

# Check if Node is available
if ! command -v node &> /dev/null
then
    echo "Error: Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Install Python dependencies
echo "Installing Python dependencies..."
pip3 install -r requirements.txt

# Install Node dependencies
if command -v yarn &> /dev/null
then
    echo "Installing Node dependencies with Yarn..."
    cd frontend
    yarn install
    yarn dev &
    BACKEND_PID=$!
    
    # Return to original directory
    cd ..
else
    # Fallback to npm
    echo "Installing Node dependencies with NPM..."
    cd frontend
    npm install
    npm install recharts styled-components
    npm run dev &
    BACKEND_PID=$!
    
    cd ..
fi

# Start backend in background
echo "Starting backend on http://localhost:8000"
python3 backend/main.py &
POSS_FRONTEND_PID=$!

# Wait for user interrupt
echo "Dashboard modules starting up..."
echo "Frontend HTTP server running on http://localhost:3000"
echo "Backend API / WebSocket running on http://localhost:8000"
echo "CAN bus simulation mode enabled (for testing without hardware)"
echo ""
echo "Press Ctrl+C to stop both services"

# Function to handle program termination
cleanup() {
    echo ""
    echo "Stopping services..."
    
    # Kill child processes
    if [ ! -z "$POSS_FRONTEND_PID" ]; then kill $POSS_FRONTEND_PID 2>/dev/null; fi
    if [ ! -z "$BACKEND_PID" ]; then kill $BACKEND_PID 2>/dev/null; fi
    
    # Stop any remaining web servers
    lsof -ti:3000 | xargs kill -9 2>/dev/null
    lsof -ti:8000 | xargs kill -9 2>/dev/null
    
    echo "Shutdown complete."
    exit 130  # 130 is SIGINT exit code - intentional Ctrl+C handled gracefully
}

# Install trap to catch Ctrl+C interrupt
trap cleanup INT

wait
