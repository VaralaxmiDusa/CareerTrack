
@echo off
title CareerTrack Launcher

cd /d "%~dp0"

echo Starting CareerTrack Backend...
start "CareerTrack Backend" cmd /k "cd /d "%~dp0server" && npm run dev"

timeout /t 3 /nobreak >nul

echo Starting CareerTrack Frontend...
start "CareerTrack Frontend" cmd /k "cd /d "%~dp0client" && npm run dev"

timeout /t 5 /nobreak >nul

echo Opening CareerTrack...
start http://localhost:5173/

echo CareerTrack started!
