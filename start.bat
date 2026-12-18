@echo off
title CareerTrack Launcher
cd /d "%~dp0"
if not exist "server\node_modules" (
  echo Installing backend dependencies...
  start "CareerTrack Backend Setup" /wait cmd /c "cd /d "%~dp0server" && npm install"
)
if not exist "client\node_modules" (
  echo Installing frontend dependencies...
  start "CareerTrack Frontend Setup" /wait cmd /c "cd /d "%~dp0client" && npm install"
)
echo Starting CareerTrack backend...
start "CareerTrack Backend" cmd /k "cd /d "%~dp0server" && npm run dev"
timeout /t 3 /nobreak >nul
echo Starting CareerTrack frontend...
start "CareerTrack Frontend" cmd /k "cd /d "%~dp0client" && npm run dev"
timeout /t 5 /nobreak >nul
start http://localhost:5173/
