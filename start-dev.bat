@echo off
echo Starting Coffee Shop Development Server...
echo.
echo Starting Backend Server...
start "Backend Server" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak >nul
echo.
echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd frontend && npm start"
echo.
echo Both servers are starting...
echo Frontend will open at http://localhost:3000
echo Backend API is running at http://localhost:5000
echo.
echo Press any key to close this window (servers will continue running)
pause >nul

