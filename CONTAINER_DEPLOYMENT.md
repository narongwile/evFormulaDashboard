# EV F1 Dashboard Container Deployment

This guide describes how to deploy the EV F1 dashboard using Docker containers for React frontend and Python backend.

## Prerequisites

- Docker installed on your system
- Docker Compose (included with Docker Desktop)
- 4GB+ available RAM
- Basic understanding of containers

## Quick Start

### 1. Deploy Complete Stack (Production)

```bash
# Deploy with the included deploy script
./deploy-container.sh deploy
```

Or manually:

```bash
# Build and start all services
docker-compose up --build -d

# Check logs
docker-compose logs -f

# Stop services
docker-compose down
```

### 2. Testing Individual Services

#### Backend Only
```bash
# Build backend container
docker build -f Dockerfile.backend -t ev-f1-backend .

# Run backend container
docker run -p 8000:8000 ev-f1-backend
```

#### Frontend Only  
```bash
# Build frontend container
docker build -f Dockerfile.frontend -t ev-f1-frontend .

# Run frontend container
docker run -p 3000:80 ev-f1-frontend
```

### 3. Development Mode

```bash
# Development with hot reload
docker-compose -f docker-compose.dev.yml up --build

# Build development stack
docker-compose -f docker-compose.simple.yml up
```

## Services Architecture

The deployment consists of:

1. **Backend API** (Python FastAPI)
   - Port: 8000 
   - Features: WebSocket, CAN bus, REST API, Telemetry
   - Environment variables:
     - `CAN_INTERFACE=vcan`
     - `LOG_LEVEL=INFO`

2. **Frontend UI** (React with Nginx)
   - Port: 3000 (routing to nginx port 80 inside container)
   - Build tools: Vite, Yarn, TypeScript
   - Features: Real-time dashboard, Mercedes styling

3. **Redis Cache** (Optional)
   - Port: 6379
   - Features: Session storage, telemetry caching

## Container URLs

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3000 | Main Dashboard |
| Backend API | http://localhost:8000/docs | API Documentation |
| Redis | localhost:6379 | Caching |

## Troubleshooting

### Container Build Failures

```bash
# Check logs
docker-compose logs backend
docker-compose logs frontend

# Rebuild without cache  
docker-compose build --no-cache

# Clean and restart
docker-compose down -v
docker system prune -f
```

### Port Conflicts

If ports 8000 or 3000 are already in use:

1. Edit `docker-compose.yml`:
   ```yaml
   backend:
     ports:
       - "8080:8000"  # Change to different port
   ```

2. Update frontend VITE config for backend URL:
   ```docker
   ARG VITE_API_URL=http://backend:8080
   ```

### Network Connectivity Issues

1. Make sure containers are on the same network:
   ```bash
   docker network ls
   docker-compose logs
   ```

2. Test container communication:
   ```bash
   # Test backend connectivity
   curl http://localhost:8000/api/telemetry
   
   # SSH into container 
   docker-compose exec backend bash
   ```

### Performance Issues

1. **High CPU**: Check if CAN timer simulation is causing load
2. **Memory issues**: Reduce `logger` verbosity
3. **Slow build**: Check `.dockerignore` excludes development files

## Container Monitoring

The deployment includes health checking:

```bash
# Check container health
docker ps

# Detailed container inspection
docker inspect ev-f1-backend
docker inspect ev-f1-frontend
```

## Environment Customization

To customize deployment:

1. Create `.env` file in project root:
   ```env
   CAN_INTERFACE=can0
   LOG_LEVEL=DEBUG
   VITE_API_URL=http://your-backend:8000
   ```

2. Modify `docker-compose.yml` to use `.env`:
   ```yaml
   services:
     backend:
       env_file:
         - .env
   ```

## Production Considerations

1. **Reverse Proxy**: Add Traefik/Nginx in front of containers
2. **Security**: Add SSL certificates for production deployment
3. **Persistence**: Mount volumes for log storage:
   ```yaml
   volumes:
     - ./logs:/app/logs
   ```
4. **Performance**: Use `docker-compose.prod.yml` for optimized builds
5. **Scaling**: Scale frontend horizontally:
   ```bash
   docker-compose up --scale frontend=3
   ```

## APIs  

| Endpoint | Method | Returns |
|----------|--------|---------|
| `/api/telemetry` | GET | Live dashboard data |
| `/ws` | WebSocket | Real-time updates |  
| `/api/car_status` | GET | Vehicle information |
| `/docs` | GET | Interactive API docs |

### Example Requests

```bash
# Get complete telemetry
curl "http://localhost:8000/api/telemetry"

# Health check
curl "http://localhost:8000/health"

# Start using API in URLs
curl "http://localhost:8000/docs?login_required=true#Telemetry"
```

## Cleaning Up

To completely remove containers and images:

```bash
./deploy-container.sh clean
```

This command:
- Stops and removes containers  
- Deletes unused volumes
- Removes images to reclaim disk space
- Resets the Docker environment cleanly

## Adding CAN Interface Support

If you have physical CAN bus hardware:

1. Add wrapper for your CAN interface in:
   `backend/can_bus/interfaces/`
   
2. Extend CAN configuration via env vars:
   ```yaml
   environment:
     - CAN_INTERFACE=your-interface-type
   ```
   
3. Run with privileged flags if needed:
   ```yaml
   volumes:
     - /dev/ttyUSB0:/dev/ttyUSB0
   privileged: true
   ```

For additional help, check:

- Docker Compose Documentation: https://docs.docker.com/compose/
- FastAPI Crash Course: https://fastapi.tiangolo.com/tutorial/first-steps/
- React Dynamic SPA Deployment: https://vitejs.dev/guide/build.html
