#!/bin/bash
# EV F1 Dashboard Container Deployment Script

set -e

echo "🚗 EV F1 Dashboard Container Deployment"
echo "======================================"

# Check Docker installations
check_docker() {
    if ! command -v docker &> /dev/null; then
        echo "❌ Docker is not installed!"
        echo "Please install Docker first:"
        echo "  macOS: https://docs.docker.com/desktop/mac/install/"
        echo "  Linux: https://docs.docker.com/engine/install/"
        exit 1
    fi

    if command -v docker-compose &> /dev/null; then
        COMPOSE_CMD="docker-compose"
    elif docker compose version &> /dev/null; then
        COMPOSE_CMD="docker compose"
    else
        echo "❌ Docker Compose not found!"
        exit 1
    fi

    echo "✅ Docker found: $(docker --version)"
    echo "✅ Docker Compose found: $COMPOSE_CMD"
}

# Stop existing containers
cleanup() {
    echo "🧹 Cleaning up existing containers..."
    $COMPOSE_CMD down -v 2>/dev/null || true
}

# Build and run containers
deploy() {
    echo "🏗️ Building containers..."
    $COMPOSE_CMD build --no-cache

    echo "🚀 Starting EV F1 Dashboard stack..."
    $COMPOSE_CMD up -d

    echo "⏳ Waiting for services to start..."
    sleep 10

    # Check service health
    echo "🔍 Checking service status..."
    
    # Backend check
    if curl -s http://localhost:8000/api/telemetry > /dev/null; then
        echo "✅ Backend API: Running (http://localhost:8000)"
    else
        echo "⚠️ Backend may still be starting..."
    fi

    # Frontend check
    if curl -s http://localhost:3000 > /dev/null; then
        echo "✅ Frontend: Running (http://localhost:3000)"
    else
        echo "⚠️ Frontend may still be starting..."
    fi
}

# Main functions
case "${1:-deploy}" in
    "deploy"|"start")
        check_docker
        cleanup
        deploy
        
        echo ""
        echo "🎉 EV F1 Dashboard deployed successfully!"
        echo "======================================="
        echo "🤖 Backend API:  http://localhost:8000"
        echo "🌐 Frontend:    http://localhost:3000" 
        echo "📊 Dashboard:   http://localhost:3000"
        echo "📡 WebSocket:   ws://localhost:8000/ws"
        echo "🔧 Redis:       localhost:6379"
        echo ""
        echo "📋 To view logs: $COMPOSE_CMD logs -f"
        echo "🛑 To stop:     $COMPOSE_CMD down"
        ;;
    "stop")
        check_docker
        cleanup
        echo "🛑 Services stopped"
        ;;
    "restart")
        check_docker
        cleanup
        deploy
        echo "🔄 Services restarted"
        ;;
    "logs")
        check_docker
        $COMPOSE_CMD logs -f
        ;;
    "clean")
        check_docker
        cleanup
        docker system prune -f
        echo "🧹 Cleanup complete"
        ;;
    *)
        echo "Usage: $0 [deploy|stop|restart|logs|clean]"
        echo ""
        echo "Commands:"
        echo "  deploy   - Build and start all services"
        echo "  stop     - Stop all services"
        echo "  restart  - Restart all services"
        echo "  logs     - Show service logs"
        echo "  clean    - Clean up containers and images"
        exit 1
        ;;
esac
