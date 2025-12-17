# EV Formula 1 Dashboard - System Status

## 🟢 Backend Status: RUNNING
- **Port**: 8000  
- **Status**: ✅ Live and responding
- **API endpoint**: http://localhost:8000/api/telemetry

## 🔶 Frontend Status: NEEDS NODE.JS
- **Requirement**: Node.js version 18+
- **Status**: Not running 
- **Frontend build directory**: ./frontend/
- **Full requirements**: Frontend dependencies pending install

## Test Backend Now
You can test the backend immediately:

```bash
curl http://localhost:8000/api/telemetry
```

This should return JSON with:
- Real-time telemetry data
- Car performance metrics  
- Tire temperature/pressure values
- Driver biometric data (Lewis Hamilton simulation)

## Start Frontend
The frontend requires Node.js. After installing it:

```bash
cd frontend
npm install && npm run dev
```

Which will start the React dashboard on http://localhost:3000

